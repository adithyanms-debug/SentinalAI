"""
SentinelAI LLM Client — Wrapper around Google Gemini API.

Provides:
- Text generation (flash for speed, pro for quality)
- Structured JSON output via Gemini's response_schema
- Text embedding generation (single & batch)
"""

import json
import logging
from typing import Any

from google import genai
from google.genai import types

from app.core.config import settings

logger = logging.getLogger(__name__)

# ---------------------------------------------------------------------------
# Singleton client instance
# ---------------------------------------------------------------------------

_client: genai.Client | None = None


def _get_client() -> genai.Client:
    """Lazily initialize the Gemini client."""
    global _client
    if _client is None:
        if not settings.GEMINI_API_KEY:
            raise RuntimeError(
                "GEMINI_API_KEY is not configured. "
                "Add it to your .env file to use AI features."
            )
        _client = genai.Client(api_key=settings.GEMINI_API_KEY)
    return _client


# ---------------------------------------------------------------------------
# Text Generation
# ---------------------------------------------------------------------------


def generate_text(
    prompt: str,
    *,
    system_instruction: str | None = None,
    model: str | None = None,
    temperature: float = 0.3,
    max_output_tokens: int = 4096,
) -> str:
    """Generate text using Gemini.

    Args:
        prompt: The user prompt.
        system_instruction: Optional system instruction.
        model: Model name override. Defaults to GEMINI_FLASH_MODEL.
        temperature: Sampling temperature (lower = more deterministic).
        max_output_tokens: Maximum tokens in the response.

    Returns:
        Generated text string.
    """
    client = _get_client()
    model_name = model or settings.GEMINI_FLASH_MODEL

    config = types.GenerateContentConfig(
        temperature=temperature,
        max_output_tokens=max_output_tokens,
    )
    if system_instruction:
        config.system_instruction = system_instruction

    response = client.models.generate_content(
        model=model_name,
        contents=prompt,
        config=config,
    )
    return response.text


def generate_structured(
    prompt: str,
    response_schema: dict[str, Any],
    *,
    system_instruction: str | None = None,
    model: str | None = None,
    temperature: float = 0.2,
) -> dict:
    """Generate structured JSON output using Gemini's response_schema.

    Args:
        prompt: The user prompt.
        response_schema: JSON Schema dict for the expected output.
        system_instruction: Optional system instruction.
        model: Model name override. Defaults to GEMINI_FLASH_MODEL.
        temperature: Sampling temperature.

    Returns:
        Parsed JSON dict matching the response_schema.
    """
    client = _get_client()
    model_name = model or settings.GEMINI_FLASH_MODEL

    config = types.GenerateContentConfig(
        temperature=temperature,
        max_output_tokens=4096,
        response_mime_type="application/json",
        response_schema=response_schema,
    )
    if system_instruction:
        config.system_instruction = system_instruction

    response = client.models.generate_content(
        model=model_name,
        contents=prompt,
        config=config,
    )

    try:
        return json.loads(response.text)
    except json.JSONDecodeError:
        logger.error("Failed to parse structured response: %s", response.text)
        raise ValueError("LLM returned invalid JSON for structured output.")


# ---------------------------------------------------------------------------
# Embeddings
# ---------------------------------------------------------------------------


def generate_embedding(text: str) -> list[float]:
    """Generate embedding vector for a single text.

    Returns:
        List of floats (768-dimensional vector by default).
    """
    client = _get_client()

    result = client.models.embed_content(
        model=settings.EMBEDDING_MODEL,
        contents=text,
    )
    return result.embeddings[0].values


def generate_embeddings_batch(texts: list[str]) -> list[list[float]]:
    """Generate embeddings for a batch of texts.

    Args:
        texts: List of text strings to embed.

    Returns:
        List of embedding vectors, one per input text.
    """
    client = _get_client()

    result = client.models.embed_content(
        model=settings.EMBEDDING_MODEL,
        contents=texts,
    )
    return [e.values for e in result.embeddings]
