"""
Copilot Agent — LangGraph-powered Investigation Assistant.

Uses a ReAct-style agent pattern:
1. User sends a message
2. Agent decides which tool to call (or responds directly)
3. Tool executes and returns results
4. Agent synthesizes tool output into a response
5. Conversation state is maintained across turns
"""

import json
import logging
from typing import Annotated, TypedDict
from uuid import UUID

from langgraph.graph import END, StateGraph
from langgraph.graph.message import add_messages
from sqlalchemy.orm import Session

from app.ai.copilot.copilot_tools import TOOL_REGISTRY
from app.ai.llm_client import generate_structured, generate_text

logger = logging.getLogger(__name__)


# ---------------------------------------------------------------------------
# Agent State
# ---------------------------------------------------------------------------


class AgentState(TypedDict):
    """State maintained across the agent graph."""

    messages: Annotated[list[dict], add_messages]
    db: Session  # Passed through state, not serialized
    tool_output: str
    should_continue: bool


# ---------------------------------------------------------------------------
# System Prompt
# ---------------------------------------------------------------------------

SYSTEM_PROMPT = """You are SentinelAI Investigation Copilot — an AI assistant for law enforcement investigators.

You help investigators by:
- Searching the crime database using natural language
- Finding similar FIRs and crime cases
- Summarizing FIRs and extracting key details
- Identifying repeat offenders
- Generating dashboard insights and crime trends

AVAILABLE TOOLS:
{tool_descriptions}

INSTRUCTIONS:
1. Understand the user's investigation query
2. Decide if you need to use a tool or can answer directly
3. If using a tool, specify which tool and what input to give it
4. After getting tool results, synthesize them into a clear, actionable response
5. Remember previous conversation context for follow-up questions
6. Always be professional and investigation-focused

When you need to use a tool, respond with a JSON object:
{{"tool": "tool_name", "input": "the input for the tool"}}

When you can answer directly without a tool, just respond with your answer.
"""


def _get_system_prompt() -> str:
    """Build system prompt with tool descriptions."""
    tool_descs = "\n".join(
        f"- {name}: {info['description']}" for name, info in TOOL_REGISTRY.items()
    )
    return SYSTEM_PROMPT.format(tool_descriptions=tool_descs)


# ---------------------------------------------------------------------------
# Agent Nodes
# ---------------------------------------------------------------------------

_TOOL_DECISION_SCHEMA = {
    "type": "object",
    "properties": {
        "use_tool": {
            "type": "boolean",
            "description": "True if a tool should be used, False if answering directly.",
        },
        "tool": {
            "type": "string",
            "description": "Tool name to use (only if use_tool is true).",
        },
        "input": {
            "type": "string",
            "description": "Input for the tool (only if use_tool is true).",
        },
        "direct_response": {
            "type": "string",
            "description": "Direct response to the user (only if use_tool is false).",
        },
    },
    "required": ["use_tool"],
}


def agent_node(state: AgentState) -> dict:
    """The agent decides whether to use a tool or respond directly."""
    messages = state["messages"]

    # Build conversation context
    conversation = ""
    for msg in messages:
        if isinstance(msg, dict):
            role = msg.get("role", "user")
            content = msg.get("content", "")
        else:
            role = getattr(msg, "type", "user")
            content = getattr(msg, "content", str(msg))
        conversation += f"\n{role.upper()}: {content}"

    # Add tool output context if available
    if state.get("tool_output"):
        conversation += f"\n\nTOOL RESULT:\n{state['tool_output']}"

    prompt = f"""Based on the conversation below, decide your next action.
If a tool result is provided, synthesize it into a helpful response.
If no tool result and the user's query needs data, choose a tool.
If you can answer directly, do so.

CONVERSATION:
{conversation}"""

    try:
        decision = generate_structured(
            prompt=prompt,
            response_schema=_TOOL_DECISION_SCHEMA,
            system_instruction=_get_system_prompt(),
        )
    except Exception as e:
        logger.error("Agent decision failed: %s", e)
        return {
            "messages": [
                {"role": "assistant", "content": f"I encountered an error: {str(e)}"}
            ],
            "tool_output": "",
            "should_continue": False,
        }

    if state.get("tool_output"):
        # We already have tool output — synthesize a response
        synthesis_prompt = f"""The user asked about crime data. Here's the tool result:

{state['tool_output']}

Previous conversation:
{conversation}

Provide a clear, concise, investigation-focused response based on the tool result.
Be specific with numbers and details from the data."""

        response = generate_text(
            prompt=synthesis_prompt,
            system_instruction=_get_system_prompt(),
        )

        return {
            "messages": [{"role": "assistant", "content": response}],
            "tool_output": "",
            "should_continue": False,
        }

    if decision.get("use_tool"):
        tool_name = decision.get("tool", "")
        tool_input = decision.get("input", "")

        if tool_name not in TOOL_REGISTRY:
            return {
                "messages": [
                    {
                        "role": "assistant",
                        "content": f"I tried to use an unknown tool: {tool_name}. Let me try a different approach.",
                    }
                ],
                "tool_output": "",
                "should_continue": False,
            }

        return {
            "messages": [],
            "tool_output": "",
            "should_continue": True,
            "_tool_name": tool_name,
            "_tool_input": tool_input,
        }
    else:
        return {
            "messages": [
                {
                    "role": "assistant",
                    "content": decision.get(
                        "direct_response", "I'm ready to help with your investigation."
                    ),
                }
            ],
            "tool_output": "",
            "should_continue": False,
        }


def tool_node(state: AgentState) -> dict:
    """Execute the selected tool."""
    tool_name = state.get("_tool_name", "")
    tool_input = state.get("_tool_input", "")
    db = state.get("db")

    if not tool_name or tool_name not in TOOL_REGISTRY:
        return {
            "tool_output": "No valid tool selected.",
            "should_continue": False,
        }

    tool_fn = TOOL_REGISTRY[tool_name]["function"]

    try:
        result = tool_fn(db, tool_input)
        return {
            "tool_output": result,
            "should_continue": True,  # Go back to agent for synthesis
        }
    except Exception as e:
        logger.error("Tool %s failed: %s", tool_name, e)
        return {
            "tool_output": f"Tool execution failed: {str(e)}",
            "should_continue": True,
        }


def should_continue(state: AgentState) -> str:
    """Decide whether to continue to tools or end."""
    if state.get("should_continue") and state.get("_tool_name"):
        return "tools"
    elif state.get("tool_output") and state.get("should_continue"):
        return "agent"
    return END


def should_synthesize(state: AgentState) -> str:
    """After tool execution, go back to agent for synthesis."""
    return "agent"


# ---------------------------------------------------------------------------
# Build the Agent Graph
# ---------------------------------------------------------------------------


def build_copilot_graph() -> StateGraph:
    """Build the LangGraph state graph for the copilot."""
    graph = StateGraph(AgentState)

    graph.add_node("agent", agent_node)
    graph.add_node("tools", tool_node)

    graph.set_entry_point("agent")

    graph.add_conditional_edges("agent", should_continue, {"tools": "tools", END: END})
    graph.add_edge("tools", "agent")  # Always go back to agent after tool execution

    return graph.compile()


# Singleton compiled graph
_copilot_graph = None


def get_copilot() -> StateGraph:
    """Get or create the compiled copilot graph."""
    global _copilot_graph
    if _copilot_graph is None:
        _copilot_graph = build_copilot_graph()
    return _copilot_graph


# ---------------------------------------------------------------------------
# Public API
# ---------------------------------------------------------------------------


def run_copilot(
    db: Session,
    message: str,
    conversation_history: list[dict] | None = None,
) -> str:
    """Run the investigation copilot with a user message.

    Args:
        db: Database session.
        message: User's message.
        conversation_history: Previous messages in the conversation.

    Returns:
        Assistant's response string.
    """
    copilot = get_copilot()

    messages = conversation_history or []
    messages.append({"role": "user", "content": message})

    initial_state = {
        "messages": messages,
        "db": db,
        "tool_output": "",
        "should_continue": False,
    }

    try:
        result = copilot.invoke(initial_state)

        # Extract the last assistant message
        for msg in reversed(result.get("messages", [])):
            if isinstance(msg, dict) and msg.get("role") == "assistant":
                return msg["content"]
            elif hasattr(msg, "type") and msg.type == "ai":
                return msg.content

        return "I processed your request but couldn't generate a response."
    except Exception as e:
        logger.error("Copilot execution failed: %s", e)
        return f"I encountered an error while processing your request: {str(e)}"
