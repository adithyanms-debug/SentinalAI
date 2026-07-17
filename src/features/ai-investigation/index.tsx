import svgPaths from "@/assets/icons/generated/svg-e68ikdnlxr";
import imgAb6AXuBXnZknmYyJqrgPMdVb3O1Y2LCj6WRvwbu81UwcxWaSyHOt9WYdfgyfdeG9YI1NqfiXYf1ZupsMBwgkl32UmcWv0M6CPcjDxscSojIzag2RkKo8Ak03MIxOcm7NAwFWnUEs46Sx1Uh7ZSv7KxENzefKtVn5LMumIqY0Yw508O7Hpxa8Tx2Kc3V4Wi7DwUrRkNbYfHcMt6Q2FeMyIru3SUoDbGnapw9OqY1S3Ir7SKgCrVfUy5 from "@/assets/images/ai-investigation-preview.png";

function Container1() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px overflow-clip relative" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[14px] text-[rgba(195,198,215,0.5)] w-full">
        <p className="leading-[normal]">Ask SentinelAI to investigate a crime... (e.g., Find burglary cases involving white SUVs near Mysuru during the last 90 days)</p>
      </div>
    </div>
  );
}

function Input() {
  return (
    <div className="relative shrink-0 w-full" data-name="Input">
      <div className="flex flex-row justify-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-start justify-center pb-[14px] pl-[48px] pr-[16px] pt-[13px] relative size-full">
          <Container1 />
        </div>
      </div>
    </div>
  );
}

function Container2() {
  return (
    <div className="absolute bottom-[22.73%] content-stretch flex flex-col items-start left-[16px] top-[22.73%]" data-name="Container">
      <div className="relative shrink-0 size-[22px]" data-name="Icon">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 22 22">
          <path d={svgPaths.p11c2d500} fill="var(--fill-0, #7C3AED)" id="Icon" />
        </svg>
      </div>
    </div>
  );
}

function Container() {
  return (
    <div className="flex-[1_0_0] min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Input />
        <Container2 />
      </div>
    </div>
  );
}

function Container4() {
  return (
    <div className="h-[19px] relative shrink-0 w-[14px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 19">
        <g id="Container">
          <path d={svgPaths.p39e29d00} fill="var(--fill-0, #C3C6D7)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Button() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center pb-[14px] pt-[8px] px-[8px] relative rounded-[8px] shrink-0" data-name="Button">
      <Container4 />
    </div>
  );
}

function Container5() {
  return (
    <div className="h-[20px] relative shrink-0 w-[12.5px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12.5 20">
        <g id="Container">
          <path d={svgPaths.p2fe31000} fill="var(--fill-0, #C3C6D7)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Button1() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center pb-[14px] pt-[8px] px-[8px] relative rounded-[8px] shrink-0" data-name="Button">
      <Container5 />
    </div>
  );
}

function Container6() {
  return (
    <div className="relative shrink-0 size-[10.5px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10.5 10.5">
        <g id="Container">
          <path d={svgPaths.p210dd580} fill="var(--fill-0, white)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Container7() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[14px] text-center text-white whitespace-nowrap">
        <p className="leading-[20px]">Run Investigation</p>
      </div>
    </div>
  );
}

function Button2() {
  return (
    <div className="bg-[#7c3aed] content-stretch flex gap-[7.99px] items-center px-[16px] py-[8px] relative rounded-[12px] shrink-0" data-name="Button">
      <Container6 />
      <Container7 />
    </div>
  );
}

function Container3() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[4px] items-center pr-[8px] relative size-full">
        <Button />
        <Button1 />
        <Button2 />
      </div>
    </div>
  );
}

function BackgroundBorder() {
  return (
    <div className="bg-[#1e293b] relative rounded-[16px] shrink-0 w-full" data-name="Background+Border">
      <div aria-hidden className="absolute border border-[rgba(124,58,237,0.3)] border-solid inset-0 pointer-events-none rounded-[16px]" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[12px] items-center p-[7px] relative size-full">
          <div className="absolute bg-[rgba(255,255,255,0)] inset-0 rounded-[16px] shadow-[0px_0px_15px_-3px_rgba(124,58,237,0.2)]" data-name="Overlay+Shadow" />
          <Container />
          <Container3 />
        </div>
      </div>
    </div>
  );
}

function NaturalLanguageQueryBar() {
  return (
    <div className="relative shrink-0 w-full" data-name="Natural Language Query Bar">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start p-[24px] relative size-full">
        <BackgroundBorder />
      </div>
    </div>
  );
}

function Button3() {
  return (
    <div className="relative shrink-0" data-name="Button">
      <div aria-hidden className="absolute border-[#b4c5ff] border-b-2 border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center justify-center pb-[23.5px] pt-[20.5px] relative size-full">
        <div className="[word-break:break-word] flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#b4c5ff] text-[14px] text-center whitespace-nowrap">
          <p className="leading-[20px]">Investigation</p>
        </div>
      </div>
    </div>
  );
}

function Button4() {
  return (
    <div className="relative shrink-0" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center justify-center px-[11.17px] py-[12px] relative size-full">
        <div className="[word-break:break-word] flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#c3c6d7] text-[14px] text-center whitespace-nowrap">
          <p className="leading-[20px] mb-0">Case</p>
          <p className="leading-[20px]">Files</p>
        </div>
      </div>
    </div>
  );
}

function Button5() {
  return (
    <div className="relative shrink-0" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center justify-center pl-[9.92px] pr-[9.94px] py-[12px] relative size-full">
        <div className="[word-break:break-word] flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#c3c6d7] text-[14px] text-center whitespace-nowrap">
          <p className="leading-[20px] mb-0">Crime</p>
          <p className="leading-[20px]">Map</p>
        </div>
      </div>
    </div>
  );
}

function Button6() {
  return (
    <div className="relative shrink-0" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center justify-center px-[13.08px] py-[12px] relative size-full">
        <div className="[word-break:break-word] flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#c3c6d7] text-[14px] text-center whitespace-nowrap">
          <p className="leading-[20px] mb-0">Network</p>
          <p className="leading-[20px]">Graph</p>
        </div>
      </div>
    </div>
  );
}

function Button7() {
  return (
    <div className="relative shrink-0" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center justify-center pb-[22.5px] pt-[21.5px] relative size-full">
        <div className="[word-break:break-word] flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#c3c6d7] text-[14px] text-center whitespace-nowrap">
          <p className="leading-[20px]">Timeline</p>
        </div>
      </div>
    </div>
  );
}

function Button8() {
  return (
    <div className="relative shrink-0" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center justify-center pb-[22.5px] pt-[21.5px] relative size-full">
        <div className="[word-break:break-word] flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#c3c6d7] text-[14px] text-center whitespace-nowrap">
          <p className="leading-[20px]">Evidence</p>
        </div>
      </div>
    </div>
  );
}

function Button9() {
  return (
    <div className="relative shrink-0" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center justify-center pb-[22.5px] pt-[21.5px] relative size-full">
        <div className="[word-break:break-word] flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#c3c6d7] text-[14px] text-center whitespace-nowrap">
          <p className="leading-[20px]">Reports</p>
        </div>
      </div>
    </div>
  );
}

function TabBar() {
  return (
    <div className="relative shrink-0 w-full" data-name="Tab Bar">
      <div aria-hidden className="absolute border-[rgba(255,255,255,0.05)] border-b border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[32px] items-start pb-px px-[24px] relative size-full">
        <Button3 />
        <Button4 />
        <Button5 />
        <Button6 />
        <Button7 />
        <Button8 />
        <Button9 />
      </div>
    </div>
  );
}

function Background() {
  return (
    <div className="bg-[#32343d] content-stretch flex flex-col items-start pb-[12.185px] pl-[16px] pr-[44.05px] pt-[11.065px] relative rounded-bl-[16px] rounded-br-[16px] rounded-tl-[16px] shrink-0" data-name="Background">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#e1e2ed] text-[13px] whitespace-nowrap">
        <p className="leading-[21.13px] mb-0">{`Cross-reference the financial activity of suspect "Vikram Singh" with the jewelry`}</p>
        <p className="leading-[21.13px]">store heist on Oct 14th. Highlight any anomalies in transaction patterns.</p>
      </div>
    </div>
  );
}

function Container8() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['JetBrains_Mono:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#c3c6d7] text-[10px] uppercase whitespace-nowrap">
        <p className="leading-[15px]">TODAY 09:12 AM</p>
      </div>
    </div>
  );
}

function UserMessage() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-end max-w-[594.1500244140625px] relative shrink-0 w-[553.34px]" data-name="User Message">
      <Background />
      <Container8 />
    </div>
  );
}

function Container9() {
  return (
    <div className="relative shrink-0 size-[12.833px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12.8333 12.8333">
        <g id="Container">
          <path d={svgPaths.p336e5380} fill="var(--fill-0, #7C3AED)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function OverlayBorder() {
  return (
    <div className="bg-[rgba(124,58,237,0.2)] content-stretch flex items-center justify-center p-px relative rounded-[9999px] shrink-0 size-[32px]" data-name="Overlay+Border">
      <div aria-hidden className="absolute border border-[rgba(124,58,237,0.3)] border-solid inset-0 pointer-events-none rounded-[9999px]" />
      <Container9 />
    </div>
  );
}

function Heading3() {
  return (
    <div className="relative shrink-0 w-full" data-name="Heading 4">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <div className="[word-break:break-word] flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#7c3aed] text-[11px] tracking-[-0.55px] uppercase w-full">
          <p className="leading-[16.5px]">EXECUTIVE SUMMARY</p>
        </div>
      </div>
    </div>
  );
}

function Container11() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pb-[0.81px] relative size-full">
        <div className="[word-break:break-word] flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#e1e2ed] text-[13px] w-full">
          <p className="leading-[17.88px] mb-0">Multiple high-value digital transfers flagged within 2 hours of the jewelry heist. Correlating</p>
          <p className="leading-[17.88px]">{`suspect's location data with merchant IDs reveals high-risk proximity.`}</p>
        </div>
      </div>
    </div>
  );
}

function ExecutiveSummary() {
  return (
    <div className="relative shrink-0 w-full" data-name="Executive Summary">
      <div aria-hidden className="absolute border-[rgba(255,255,255,0.05)] border-b border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[2.94px] items-start pb-[13px] relative size-full">
        <Heading3 />
        <Container11 />
      </div>
    </div>
  );
}

function Heading4() {
  return (
    <div className="relative shrink-0 w-full" data-name="Heading 4">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <div className="[word-break:break-word] flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#e1e2ed] text-[11px] tracking-[-0.55px] uppercase w-full">
          <p className="leading-[16.5px]">KEY FINDINGS</p>
        </div>
      </div>
    </div>
  );
}

function Item() {
  return (
    <div className="h-[18px] relative shrink-0 w-full" data-name="Item">
      <div className="-translate-y-1/2 absolute flex flex-col font-['Inter:Regular',sans-serif] justify-center left-0 not-italic text-[#c3c6d7] top-[9px]">
        <p className="leading-[18px]">{` `}</p>
      </div>
      <div className="-translate-y-1/2 absolute flex flex-col font-['Inter:Regular',sans-serif] justify-center left-0 not-italic text-[#c3c6d7] top-[8.5px]">
        <p className="leading-[18px]">{`Anomalous transaction of `}</p>
      </div>
      <div className="-translate-y-1/2 absolute flex flex-col font-['JetBrains_Mono:Regular','Noto_Sans:Regular','Noto_Sans_Math:Regular','Noto_Sans_Symbols:Regular','Noto_Sans_Symbols2:Regular',sans-serif] justify-center left-[148.44px] text-[#e1e2ed] top-[9px]">
        <p className="leading-[18px]">₹1,45,000</p>
      </div>
      <div className="-translate-y-1/2 absolute flex flex-col font-['Inter:Regular',sans-serif] justify-center left-[212.03px] not-italic text-[#c3c6d7] top-[8.5px]">
        <p className="leading-[18px]">{` to a known shell company.`}</p>
      </div>
    </div>
  );
}

function Item1() {
  return (
    <div className="h-[18px] relative shrink-0 text-[#c3c6d7] w-full" data-name="Item">
      <div className="-translate-y-1/2 absolute flex flex-col font-['Inter:Regular',sans-serif] justify-center left-0 not-italic top-[9px]">
        <p className="leading-[18px]">{` `}</p>
      </div>
      <div className="-translate-y-1/2 absolute flex flex-col font-['Inter:Regular',sans-serif] justify-center left-0 not-italic top-[8.5px]">
        <p className="leading-[18px]">{`Cell tower ping `}</p>
      </div>
      <div className="-translate-y-1/2 absolute flex flex-col font-['JetBrains_Mono:Regular',sans-serif] justify-center left-[88.31px] top-[9px]">
        <p className="leading-[18px]">#982-A</p>
      </div>
      <div className="-translate-y-1/2 absolute flex flex-col font-['Inter:Regular',sans-serif] justify-center left-[131.52px] not-italic top-[8.5px]">
        <p className="leading-[18px]">{` confirms suspect within 500m of crime scene.`}</p>
      </div>
    </div>
  );
}

function Item2() {
  return (
    <div className="content-stretch flex flex-col font-['Inter:Regular',sans-serif] isolate items-start not-italic relative shrink-0 text-[#c3c6d7] w-full" data-name="Item">
      <div className="flex flex-col justify-center mb-[-17.5px] relative shrink-0 z-[2]">
        <p className="leading-[18px]">{`Encryption pattern matches Modus Operandi of "FIR-2023-99".`}</p>
      </div>
      <div className="flex flex-col justify-center relative shrink-0 z-[1]">
        <p className="leading-[18px]">{` `}</p>
      </div>
    </div>
  );
}

function List() {
  return (
    <div className="relative shrink-0 w-full" data-name="List">
      <div className="[word-break:break-word] bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col font-normal gap-[4px] items-start leading-[0] pl-[16px] relative size-full text-[12px] whitespace-nowrap">
        <Item />
        <Item1 />
        <Item2 />
      </div>
    </div>
  );
}

function KeyFindings() {
  return (
    <div className="relative shrink-0 w-full" data-name="Key Findings">
      <div aria-hidden className="absolute border-[rgba(255,255,255,0.05)] border-b border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[4px] items-start pb-[13px] relative size-full">
        <Heading4 />
        <List />
      </div>
    </div>
  );
}

function BackgroundBorder1() {
  return (
    <div className="bg-[#32343d] relative rounded-[4px] self-stretch shrink-0" data-name="Background+Border">
      <div aria-hidden className="absolute border border-[rgba(255,255,255,0.1)] border-solid inset-0 pointer-events-none rounded-[4px]" />
      <div className="content-stretch flex flex-col items-start px-[9px] py-[3px] relative size-full">
        <div className="[word-break:break-word] flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#c3c6d7] text-[10px] whitespace-nowrap">
          <p className="leading-[15px]">Bank_Logs.csv</p>
        </div>
      </div>
    </div>
  );
}

function BackgroundBorder2() {
  return (
    <div className="bg-[#32343d] relative rounded-[4px] self-stretch shrink-0" data-name="Background+Border">
      <div aria-hidden className="absolute border border-[rgba(255,255,255,0.1)] border-solid inset-0 pointer-events-none rounded-[4px]" />
      <div className="content-stretch flex flex-col items-start px-[9px] py-[3px] relative size-full">
        <div className="[word-break:break-word] flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#c3c6d7] text-[10px] whitespace-nowrap">
          <p className="leading-[15px]">CDR_Export_1410.xlsx</p>
        </div>
      </div>
    </div>
  );
}

function Container12() {
  return (
    <div className="h-[21px] relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[8px] items-start relative size-full">
        <BackgroundBorder1 />
        <BackgroundBorder2 />
      </div>
    </div>
  );
}

function Container14() {
  return (
    <div className="h-[11.667px] relative shrink-0 w-[9.333px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9.33333 11.6667">
        <g id="Container">
          <path d={svgPaths.p3d8f00c0} fill="var(--fill-0, #E1E2ED)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Container15() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#e1e2ed] text-[10px] uppercase whitespace-nowrap">
        <p className="leading-[15px]">VIEW ON MAP</p>
      </div>
    </div>
  );
}

function Container13() {
  return (
    <div className="content-stretch flex gap-[6px] items-center relative shrink-0" data-name="Container">
      <Container14 />
      <Container15 />
    </div>
  );
}

function Margin() {
  return (
    <div className="flex-[1_0_0] min-w-[90.08000183105469px] relative" data-name="Margin">
      <div className="flex flex-col items-end min-w-[inherit] size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-end min-w-[inherit] pl-[243.828px] relative size-full">
          <Container13 />
        </div>
      </div>
    </div>
  );
}

function EvidenceUsedGeographic() {
  return (
    <div className="relative shrink-0 w-full" data-name="Evidence Used & Geographic">
      <div aria-hidden className="absolute border-[rgba(255,255,255,0.05)] border-b border-solid border-t inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[16.002px] items-center pb-[13px] pt-[9px] relative size-full">
        <Container12 />
        <Margin />
      </div>
    </div>
  );
}

function Container16() {
  return (
    <div className="h-[3.7px] relative shrink-0 w-[6px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6 3.7">
        <g id="Container">
          <path d={svgPaths.p2e72bd00} fill="var(--fill-0, #E1E2ED)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function DetailsAiReasoningCollapsibleSlotSummary() {
  return (
    <div className="relative shrink-0 w-full" data-name="Details - AI Reasoning (Collapsible) → Slot → Summary">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[4px] items-center relative size-full">
        <Container16 />
        <div className="[word-break:break-word] flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#e1e2ed] text-[11px] whitespace-nowrap">
          <p className="leading-[16.5px]">WHY SENTINELAI REACHED THIS CONCLUSION (CONFIDENCE: 92%)</p>
        </div>
      </div>
    </div>
  );
}

function Button10() {
  return (
    <div className="bg-[rgba(180,197,255,0.1)] content-stretch flex flex-col items-center justify-center px-[13px] py-[7px] relative rounded-[8px] shrink-0" data-name="Button">
      <div aria-hidden className="absolute border border-[rgba(180,197,255,0.2)] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="[word-break:break-word] flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#b4c5ff] text-[11px] text-center whitespace-nowrap">
        <p className="leading-[16.5px]">Freeze Account</p>
      </div>
    </div>
  );
}

function Button11() {
  return (
    <div className="bg-[rgba(55,57,66,0.2)] content-stretch flex flex-col items-center justify-center px-[13px] py-[7px] relative rounded-[8px] shrink-0" data-name="Button">
      <div aria-hidden className="absolute border border-[rgba(255,255,255,0.1)] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="[word-break:break-word] flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#e1e2ed] text-[11px] text-center whitespace-nowrap">
        <p className="leading-[16.5px]">Summon Suspect</p>
      </div>
    </div>
  );
}

function Button12() {
  return (
    <div className="bg-[rgba(55,57,66,0.2)] content-stretch flex flex-col items-center justify-center px-[13px] py-[7px] relative rounded-[8px] shrink-0" data-name="Button">
      <div aria-hidden className="absolute border border-[rgba(255,255,255,0.1)] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="[word-break:break-word] flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#e1e2ed] text-[11px] text-center whitespace-nowrap">
        <p className="leading-[16.5px]">Draft Report</p>
      </div>
    </div>
  );
}

function NextActions() {
  return (
    <div className="relative shrink-0 w-full" data-name="Next Actions">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[8px] items-start pt-[4.5px] relative size-full">
        <Button10 />
        <Button11 />
        <Button12 />
      </div>
    </div>
  );
}

function BackgroundVerticalBorder() {
  return (
    <div className="bg-[#1e293b] relative rounded-[12px] shrink-0 w-full" data-name="Background+VerticalBorder">
      <div aria-hidden className="absolute border-[#7c3aed] border-l-4 border-solid inset-0 pointer-events-none rounded-[12px]" />
      <div className="content-stretch flex flex-col gap-[11.5px] items-start pl-[20px] pr-[16px] py-[16px] relative size-full">
        <ExecutiveSummary />
        <KeyFindings />
        <EvidenceUsedGeographic />
        <DetailsAiReasoningCollapsibleSlotSummary />
        <NextActions />
      </div>
    </div>
  );
}

function Container10() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative self-stretch" data-name="Container">
      <BackgroundVerticalBorder />
    </div>
  );
}

function AiResponseCardCompact() {
  return (
    <div className="content-stretch flex gap-[16px] items-start relative shrink-0 w-full" data-name="AI Response Card (Compact -40%)">
      <OverlayBorder />
      <Container10 />
    </div>
  );
}

function Background1() {
  return (
    <div className="bg-[#32343d] content-stretch flex flex-col items-start pb-[12.185px] pl-[16px] pr-[48.59px] pt-[11.065px] relative rounded-bl-[16px] rounded-br-[16px] rounded-tl-[16px] shrink-0" data-name="Background">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#e1e2ed] text-[13px] whitespace-nowrap">
        <p className="leading-[21.13px] mb-0">{`Identify all related cases where this "shell company" has appeared in the last 12`}</p>
        <p className="leading-[21.13px]">months.</p>
      </div>
    </div>
  );
}

function AnotherInteraction() {
  return (
    <div className="content-stretch flex flex-col items-end max-w-[594.1500244140625px] relative shrink-0 w-[553.34px]" data-name="Another Interaction">
      <Background1 />
    </div>
  );
}

function Container18() {
  return (
    <div className="relative shrink-0 size-[12.833px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12.8333 12.8333">
        <g id="Container">
          <path d={svgPaths.p336e5380} fill="var(--fill-0, #7C3AED)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function OverlayBorder1() {
  return (
    <div className="bg-[rgba(124,58,237,0.2)] content-stretch flex items-center justify-center p-px relative rounded-[9999px] shrink-0 size-[32px]" data-name="Overlay+Border">
      <div aria-hidden className="absolute border border-[rgba(124,58,237,0.3)] border-solid inset-0 pointer-events-none rounded-[9999px]" />
      <Container18 />
    </div>
  );
}

function Heading5() {
  return (
    <div className="relative shrink-0 w-full" data-name="Heading 4">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <div className="[word-break:break-word] flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#7c3aed] text-[11px] tracking-[-0.55px] uppercase w-full">
          <p className="leading-[16.5px]">{`LINKED ENTITIES & CASES`}</p>
        </div>
      </div>
    </div>
  );
}

function Paragraph() {
  return (
    <div className="relative shrink-0 w-full" data-name="Paragraph">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start justify-between relative size-full">
        <div className="[word-break:break-word] flex flex-col font-['JetBrains_Mono:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#b4c5ff] text-[10px] whitespace-nowrap">
          <p className="leading-[15px]">FIR-7821-DEL</p>
        </div>
        <div className="relative shrink-0 size-[9px]" data-name="Icon">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9 9">
            <path d={svgPaths.p3e959010} fill="var(--fill-0, #C3C6D7)" id="Icon" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Container21() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start overflow-clip relative rounded-[inherit] size-full">
        <div className="[word-break:break-word] flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#e1e2ed] text-[11px] w-full">
          <p className="leading-[16.5px]">Industrial Fraud (Okhla Phase 3)</p>
        </div>
      </div>
    </div>
  );
}

function Container23() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#c3c6d7] text-[10px] whitespace-nowrap">
        <p className="leading-[15px]">Closed</p>
      </div>
    </div>
  );
}

function Container22() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[8px] items-center pt-[4px] relative size-full">
        <div className="bg-[#ef4444] relative rounded-[9999px] shrink-0 size-[6px]" data-name="Background" />
        <Container23 />
      </div>
    </div>
  );
}

function MiniCard() {
  return (
    <div className="bg-[#11131b] flex-[1_0_0] min-w-px relative rounded-[8px]" data-name="Mini Card 1">
      <div aria-hidden className="absolute border border-[rgba(255,255,255,0.05)] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="content-stretch flex flex-col gap-[4px] items-start p-[13px] relative size-full">
        <Paragraph />
        <Container21 />
        <Container22 />
      </div>
    </div>
  );
}

function Paragraph1() {
  return (
    <div className="relative shrink-0 w-full" data-name="Paragraph">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start justify-between relative size-full">
        <div className="[word-break:break-word] flex flex-col font-['JetBrains_Mono:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#b4c5ff] text-[10px] whitespace-nowrap">
          <p className="leading-[15px]">FIR-9012-GUR</p>
        </div>
        <div className="relative shrink-0 size-[9px]" data-name="Icon">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9 9">
            <path d={svgPaths.p3e959010} fill="var(--fill-0, #C3C6D7)" id="Icon" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Container24() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start overflow-clip relative rounded-[inherit] size-full">
        <div className="[word-break:break-word] flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#e1e2ed] text-[11px] w-full">
          <p className="leading-[16.5px]">Money Laundering Investigation</p>
        </div>
      </div>
    </div>
  );
}

function Container26() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#c3c6d7] text-[10px] whitespace-nowrap">
        <p className="leading-[15px]">Active</p>
      </div>
    </div>
  );
}

function Container25() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[8px] items-center pt-[4px] relative size-full">
        <div className="bg-[#f59e0b] relative rounded-[9999px] shrink-0 size-[6px]" data-name="Background" />
        <Container26 />
      </div>
    </div>
  );
}

function MiniCard1() {
  return (
    <div className="bg-[#11131b] flex-[1_0_0] min-w-px relative rounded-[8px]" data-name="Mini Card 2">
      <div aria-hidden className="absolute border border-[rgba(255,255,255,0.05)] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="content-stretch flex flex-col gap-[4px] items-start p-[13px] relative size-full">
        <Paragraph1 />
        <Container24 />
        <Container25 />
      </div>
    </div>
  );
}

function Container20() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[12px] items-start justify-center relative size-full">
        <MiniCard />
        <MiniCard1 />
      </div>
    </div>
  );
}

function Container27() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[4px] relative size-full">
        <div className="[word-break:break-word] flex flex-col font-['Inter:Italic',sans-serif] font-normal italic justify-center leading-[0] relative shrink-0 text-[#c3c6d7] text-[11px] w-full">
          <p>
            <span className="leading-[16.5px]">{`Note: Both cases involve the same transaction node `}</span>
            <span className="[word-break:break-word] font-['JetBrains_Mono:Italic',sans-serif] font-normal italic leading-[16.5px] text-[#e1e2ed]">TID_X88219</span>
            <span className="leading-[16.5px]">.</span>
          </p>
        </div>
      </div>
    </div>
  );
}

function BackgroundVerticalBorder1() {
  return (
    <div className="bg-[#1e293b] relative rounded-[12px] shrink-0 w-full" data-name="Background+VerticalBorder">
      <div aria-hidden className="absolute border-[#7c3aed] border-l-4 border-solid inset-0 pointer-events-none rounded-[12px]" />
      <div className="content-stretch flex flex-col gap-[12px] items-start pl-[20px] pr-[16px] py-[16px] relative size-full">
        <Heading5 />
        <Container20 />
        <Container27 />
      </div>
    </div>
  );
}

function Container19() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative self-stretch" data-name="Container">
      <BackgroundVerticalBorder1 />
    </div>
  );
}

function Container17() {
  return (
    <div className="content-stretch flex gap-[16px] items-start relative shrink-0 w-full" data-name="Container">
      <OverlayBorder1 />
      <Container19 />
    </div>
  );
}

function ScrollableInvestigationTimeline() {
  return (
    <div className="flex-[1_0_0] min-h-px relative w-full" data-name="Scrollable Investigation Timeline">
      <div className="flex flex-col items-end overflow-auto rounded-[inherit] size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[24px] items-end p-[24px] relative size-full">
          <UserMessage />
          <AiResponseCardCompact />
          <AnotherInteraction />
          <Container17 />
        </div>
      </div>
    </div>
  );
}

function SectionWorkspaceLeft() {
  return (
    <div className="content-stretch flex flex-col items-start pr-px relative self-stretch shrink-0 w-[700px]" data-name="Section - Workspace (Left, 70%)">
      <div aria-hidden className="absolute border-[rgba(255,255,255,0.05)] border-r border-solid inset-0 pointer-events-none" />
      <NaturalLanguageQueryBar />
      <TabBar />
      <ScrollableInvestigationTimeline />
    </div>
  );
}

function Heading2() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Heading 3">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#c3c6d7] text-[14px] tracking-[1.4px] uppercase whitespace-nowrap">
        <p className="leading-[20px]">BRIEF SUMMARY</p>
      </div>
    </div>
  );
}

function OverlayBorder2() {
  return (
    <div className="bg-[rgba(34,197,94,0.1)] content-stretch flex flex-col items-start px-[9px] py-[3px] relative rounded-[9999px] shrink-0" data-name="Overlay+Border">
      <div aria-hidden className="absolute border border-[rgba(34,197,94,0.2)] border-solid inset-0 pointer-events-none rounded-[9999px]" />
      <div className="[word-break:break-word] flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#22c55e] text-[10px] whitespace-nowrap">
        <p className="leading-[15px]">ACTIVE</p>
      </div>
    </div>
  );
}

function Container29() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-row items-center size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-between relative size-full">
          <Heading2 />
          <OverlayBorder2 />
        </div>
      </div>
    </div>
  );
}

function Container33() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#b4c5ff] text-[20px] whitespace-nowrap">
        <p className="leading-[28px]">94%</p>
      </div>
    </div>
  );
}

function Background2() {
  return (
    <div className="bg-[#11131b] flex-[1_0_0] h-[4px] min-w-px overflow-clip relative rounded-[9999px]" data-name="Background">
      <div className="absolute bg-[#b4c5ff] inset-[0_6%_0_0]" data-name="Background" />
    </div>
  );
}

function Container32() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full" data-name="Container">
      <Container33 />
      <Background2 />
    </div>
  );
}

function Container31() {
  return (
    <div className="col-1 content-stretch flex flex-col gap-[6.5px] items-start justify-self-stretch pt-[6.5px] relative row-1 self-start shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#c3c6d7] text-[10px] uppercase whitespace-nowrap">
        <p className="leading-[15px]">CONFIDENCE</p>
      </div>
      <Container32 />
    </div>
  );
}

function Container35() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['JetBrains_Mono:Medium',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#e1e2ed] text-[20px] w-full">
        <p className="leading-[28px]">12</p>
      </div>
    </div>
  );
}

function Container34() {
  return (
    <div className="col-2 content-stretch flex flex-col gap-[6.5px] items-start justify-self-stretch pt-[6.5px] relative row-1 self-start shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#c3c6d7] text-[10px] uppercase whitespace-nowrap">
        <p className="leading-[15px]">LINKED FIRS</p>
      </div>
      <Container35 />
    </div>
  );
}

function Container37() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['JetBrains_Mono:Medium',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#e1e2ed] text-[20px] w-full">
        <p className="leading-[28px]">04</p>
      </div>
    </div>
  );
}

function Container36() {
  return (
    <div className="col-1 content-stretch flex flex-col gap-[6.5px] items-start justify-self-stretch pt-[6.5px] relative row-2 self-start shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#c3c6d7] text-[10px] uppercase whitespace-nowrap">
        <p className="leading-[15px]">SUSPECTS</p>
      </div>
      <Container37 />
    </div>
  );
}

function Container39() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['JetBrains_Mono:Medium',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#e1e2ed] text-[20px] w-full">
        <p className="leading-[28px]">18</p>
      </div>
    </div>
  );
}

function Container38() {
  return (
    <div className="col-2 content-stretch flex flex-col gap-[6.5px] items-start justify-self-stretch pt-[6.5px] relative row-2 self-start shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#c3c6d7] text-[10px] uppercase whitespace-nowrap">
        <p className="leading-[15px]">EVIDENCE FILES</p>
      </div>
      <Container39 />
    </div>
  );
}

function Container30() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid gap-x-[16px] gap-y-[16px] grid grid-cols-[repeat(2,minmax(0,1fr))] grid-rows-[__56px_56px] relative size-full">
        <Container31 />
        <Container34 />
        <Container36 />
        <Container38 />
      </div>
    </div>
  );
}

function StatusConfidence() {
  return (
    <div className="bg-[#1e293b] relative rounded-[16px] shrink-0 w-full" data-name="Status & Confidence">
      <div aria-hidden className="absolute border border-[rgba(255,255,255,0.05)] border-solid inset-0 pointer-events-none rounded-[16px]" />
      <div className="content-stretch flex flex-col gap-[24px] items-start p-[21px] relative size-full">
        <Container29 />
        <Container30 />
      </div>
    </div>
  );
}

function Container40() {
  return (
    <div className="h-[10px] relative shrink-0 w-[8px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8 10">
        <g id="Container">
          <path d={svgPaths.p2a67300} fill="var(--fill-0, #C3C6D7)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Heading6() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full" data-name="Heading 3">
      <Container40 />
      <div className="[word-break:break-word] flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#c3c6d7] text-[11px] tracking-[1.1px] uppercase whitespace-nowrap">
        <p className="leading-[16.5px]">PRIORITY ACTIONS</p>
      </div>
    </div>
  );
}

function Container42() {
  return (
    <div className="h-[9.333px] relative shrink-0 w-[11.667px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11.6667 9.33333">
        <g id="Container">
          <path d={svgPaths.p37657300} fill="var(--fill-0, #EF4444)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function OverlayBorder4() {
  return (
    <div className="bg-[rgba(239,68,68,0.2)] relative rounded-[8px] shrink-0 size-[32px]" data-name="Overlay+Border">
      <div aria-hidden className="absolute border border-[rgba(239,68,68,0.3)] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center p-px relative size-full">
        <Container42 />
      </div>
    </div>
  );
}

function Container44() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#e1e2ed] text-[12px] w-full">
        <p className="leading-[18px]">Review CCTV Footages</p>
      </div>
    </div>
  );
}

function Container45() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#c3c6d7] text-[10px] w-full">
        <p className="leading-[15px]">Sec. 45 Exit Node - Oct 14</p>
      </div>
    </div>
  );
}

function Container43() {
  return (
    <div className="flex-[1_0_0] min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Container44 />
        <Container45 />
      </div>
    </div>
  );
}

function Container46() {
  return (
    <div className="h-[6px] relative shrink-0 w-[3.7px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3.7 6">
        <g id="Container">
          <path d={svgPaths.p2dcc20c0} fill="var(--fill-0, #C3C6D7)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function OverlayBorder3() {
  return (
    <div className="bg-[rgba(55,57,66,0.1)] relative rounded-[12px] shrink-0 w-full" data-name="Overlay+Border">
      <div aria-hidden className="absolute border border-[rgba(255,255,255,0.05)] border-solid inset-0 pointer-events-none rounded-[12px]" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[12px] items-center p-[13px] relative size-full">
          <OverlayBorder4 />
          <Container43 />
          <Container46 />
        </div>
      </div>
    </div>
  );
}

function Container47() {
  return (
    <div className="h-[11.667px] relative shrink-0 w-[9.333px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9.33333 11.6667">
        <g id="Container">
          <path d={svgPaths.p39112800} fill="var(--fill-0, #F59E0B)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function OverlayBorder6() {
  return (
    <div className="bg-[rgba(245,158,11,0.2)] relative rounded-[8px] shrink-0 size-[32px]" data-name="Overlay+Border">
      <div aria-hidden className="absolute border border-[rgba(245,158,11,0.3)] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center p-px relative size-full">
        <Container47 />
      </div>
    </div>
  );
}

function Container49() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#e1e2ed] text-[12px] w-full">
        <p className="leading-[18px]">Issue BOLO Alert</p>
      </div>
    </div>
  );
}

function Container50() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#c3c6d7] text-[10px] w-full">
        <p className="leading-[15px]">Suspect vehicle: DL-8C-AA-00</p>
      </div>
    </div>
  );
}

function Container48() {
  return (
    <div className="flex-[1_0_0] min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Container49 />
        <Container50 />
      </div>
    </div>
  );
}

function Container51() {
  return (
    <div className="h-[6px] relative shrink-0 w-[3.7px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3.7 6">
        <g id="Container">
          <path d={svgPaths.p2dcc20c0} fill="var(--fill-0, #C3C6D7)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function OverlayBorder5() {
  return (
    <div className="bg-[rgba(55,57,66,0.1)] relative rounded-[12px] shrink-0 w-full" data-name="Overlay+Border">
      <div aria-hidden className="absolute border border-[rgba(255,255,255,0.05)] border-solid inset-0 pointer-events-none rounded-[12px]" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[12px] items-center p-[13px] relative size-full">
          <OverlayBorder6 />
          <Container48 />
          <Container51 />
        </div>
      </div>
    </div>
  );
}

function Container41() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-name="Container">
      <OverlayBorder3 />
      <OverlayBorder5 />
    </div>
  );
}

function PriorityActions() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-full" data-name="Priority Actions">
      <Heading6 />
      <Container41 />
    </div>
  );
}

function Container53() {
  return (
    <div className="h-[8px] relative shrink-0 w-[9px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9 8">
        <g id="Container">
          <path d={svgPaths.p181fd600} fill="var(--fill-0, #C3C6D7)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Heading7() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-name="Heading 3">
      <Container53 />
      <div className="[word-break:break-word] flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#c3c6d7] text-[11px] tracking-[1.1px] uppercase whitespace-nowrap">
        <p className="leading-[16.5px]">OFFICER NOTES</p>
      </div>
    </div>
  );
}

function Button13() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center relative shrink-0" data-name="Button">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#b4c5ff] text-[10px] text-center whitespace-nowrap">
        <p className="leading-[15px]">Add Note</p>
      </div>
    </div>
  );
}

function Container52() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-name="Container">
      <Heading7 />
      <Button13 />
    </div>
  );
}

function Container54() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <div className="[word-break:break-word] flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#c3c6d7] text-[12px] w-full">
          <p className="leading-[19.5px] mb-0">{`"Initial sweep of phone records shows`}</p>
          <p className="leading-[19.5px] mb-0">suspect was active near Cyber Hub.</p>
          <p className="leading-[19.5px] mb-0">Requesting additional data from</p>
          <p className="leading-[19.5px] mb-0">telecom providers for node</p>
          <p className="leading-[19.5px]">{`triangulation."`}</p>
        </div>
      </div>
    </div>
  );
}

function Container56() {
  return (
    <div className="h-[13.5px] relative shrink-0 w-[135.02px]" data-name="Container">
      <div className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-['JetBrains_Mono:Regular',sans-serif] font-normal justify-center leading-[0] left-0 text-[#c3c6d7] text-[9px] top-[6px] whitespace-nowrap">
        <p className="leading-[13.5px]">Pinned by Miller • 2h ago</p>
      </div>
    </div>
  );
}

function Container57() {
  return (
    <div className="h-[10px] relative shrink-0 w-[6px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6 10">
        <g id="Container">
          <path d={svgPaths.p76ea580} fill="var(--fill-0, #C3C6D7)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Container55() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-between relative size-full">
        <Container56 />
        <Container57 />
      </div>
    </div>
  );
}

function OverlayBorder7() {
  return (
    <div className="bg-[rgba(50,52,61,0.3)] relative rounded-[12px] shrink-0 w-full" data-name="Overlay+Border">
      <div aria-hidden className="absolute border border-[rgba(255,255,255,0.1)] border-dashed inset-0 pointer-events-none rounded-[12px]" />
      <div className="content-stretch flex flex-col gap-[12px] items-start p-[17px] relative size-full">
        <Container54 />
        <Container55 />
      </div>
    </div>
  );
}

function OfficerNotes() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-full" data-name="Officer Notes">
      <Container52 />
      <OverlayBorder7 />
    </div>
  );
}

function Container58() {
  return (
    <div className="relative shrink-0 size-[9px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9 9">
        <g id="Container">
          <path d={svgPaths.p1228e080} fill="var(--fill-0, #C3C6D7)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Heading8() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full" data-name="Heading 3">
      <Container58 />
      <div className="[word-break:break-word] flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#c3c6d7] text-[11px] tracking-[1.1px] uppercase whitespace-nowrap">
        <p className="leading-[16.5px]">INTELLIGENCE SOURCES</p>
      </div>
    </div>
  );
}

function Container60() {
  return (
    <div className="flex-[1_0_0] min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <div className="[word-break:break-word] flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#e1e2ed] text-[11px] w-full">
          <p className="leading-[16.5px]">FIR Database (ICJS)</p>
        </div>
      </div>
    </div>
  );
}

function Container61() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <div className="[word-break:break-word] flex flex-col font-['JetBrains_Mono:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#c3c6d7] text-[10px] whitespace-nowrap">
          <p className="leading-[15px]">Live</p>
        </div>
      </div>
    </div>
  );
}

function BackgroundBorder3() {
  return (
    <div className="bg-[#11131b] relative rounded-[8px] shrink-0 w-full" data-name="Background+Border">
      <div aria-hidden className="absolute border border-[rgba(255,255,255,0.05)] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[8px] items-center px-[13px] py-[9px] relative size-full">
          <div className="bg-[#22c55e] relative rounded-[9999px] shrink-0 size-[8px]" data-name="Background" />
          <Container60 />
          <Container61 />
        </div>
      </div>
    </div>
  );
}

function Container62() {
  return (
    <div className="flex-[1_0_0] min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <div className="[word-break:break-word] flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#e1e2ed] text-[11px] w-full">
          <p className="leading-[16.5px]">NCRB Crime Records</p>
        </div>
      </div>
    </div>
  );
}

function Container63() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <div className="[word-break:break-word] flex flex-col font-['JetBrains_Mono:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#c3c6d7] text-[10px] whitespace-nowrap">
          <p className="leading-[15px]">Live</p>
        </div>
      </div>
    </div>
  );
}

function BackgroundBorder4() {
  return (
    <div className="bg-[#11131b] relative rounded-[8px] shrink-0 w-full" data-name="Background+Border">
      <div aria-hidden className="absolute border border-[rgba(255,255,255,0.05)] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[8px] items-center px-[13px] py-[9px] relative size-full">
          <div className="bg-[#22c55e] relative rounded-[9999px] shrink-0 size-[8px]" data-name="Background" />
          <Container62 />
          <Container63 />
        </div>
      </div>
    </div>
  );
}

function Container64() {
  return (
    <div className="flex-[1_0_0] min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <div className="[word-break:break-word] flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#e1e2ed] text-[11px] w-full">
          <p className="leading-[16.5px]">Inter-State Audit Logs</p>
        </div>
      </div>
    </div>
  );
}

function Container65() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <div className="[word-break:break-word] flex flex-col font-['JetBrains_Mono:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#c3c6d7] text-[10px] whitespace-nowrap">
          <p className="leading-[15px]">Offline</p>
        </div>
      </div>
    </div>
  );
}

function BackgroundBorder5() {
  return (
    <div className="bg-[#11131b] opacity-50 relative rounded-[8px] shrink-0 w-full" data-name="Background+Border">
      <div aria-hidden className="absolute border border-[rgba(255,255,255,0.05)] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[8px] items-center px-[13px] py-[9px] relative size-full">
          <div className="bg-[#c3c6d7] relative rounded-[9999px] shrink-0 size-[8px]" data-name="Background" />
          <Container64 />
          <Container65 />
        </div>
      </div>
    </div>
  );
}

function Container59() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-name="Container">
      <BackgroundBorder3 />
      <BackgroundBorder4 />
      <BackgroundBorder5 />
    </div>
  );
}

function IntelligenceSources() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-full" data-name="Intelligence Sources">
      <Heading8 />
      <Container59 />
    </div>
  );
}

function Ab6AXuBXnZknmYyJqrgPMdVb3O1Y2LCj6WRvwbu81UwcxWaSyHOt9WYdfgyfdeG9YI1NqfiXYf1ZupsMBwgkl32UmcWv0M6CPcjDxscSojIzag2RkKo8Ak03MIxOcm7NAwFWnUEs46Sx1Uh7ZSv7KxENzefKtVn5LMumIqY0Yw508O7Hpxa8Tx2Kc3V4Wi7DwUrRkNbYfHcMt6Q2FeMyIru3SUoDbGnapw9OqY1S3Ir7SKgCrVfUy() {
  return (
    <div className="flex-[1_0_0] min-h-px relative w-full" data-name="AB6AXuBXnZknmYyJqrgPMdVB3O1Y2lCJ6wRVWBU81UwcxWaSyHOt9wYdfgyfdeG9yI1NqfiXYf1zupsMBwgkl32umcWv0m6CPcjDXSCSojIZAG2RkKO8AK0_3mIxOCM7NAw-fWn-UEs46SX1Uh7ZSv7KxENzefKtVN5lMUMIqY0Yw508o7HPXA8Tx2kc3V4WI7dwUrRKNbYFHcMT6q2-FeMyIRU3sUoDbGNAPW9OqY1S3ir7-S-KGCrVfUY5">
      <div className="absolute bg-clip-padding border-0 border-[transparent] border-solid inset-0 overflow-hidden pointer-events-none">
        <img alt="" className="absolute h-[108.12%] left-0 max-w-none top-[-4.06%] w-full" src={imgAb6AXuBXnZknmYyJqrgPMdVb3O1Y2LCj6WRvwbu81UwcxWaSyHOt9WYdfgyfdeG9YI1NqfiXYf1ZupsMBwgkl32UmcWv0M6CPcjDxscSojIzag2RkKo8Ak03MIxOcm7NAwFWnUEs46Sx1Uh7ZSv7KxENzefKtVn5LMumIqY0Yw508O7Hpxa8Tx2Kc3V4Wi7DwUrRkNbYfHcMt6Q2FeMyIru3SUoDbGnapw9OqY1S3Ir7SKgCrVfUy5} />
      </div>
    </div>
  );
}

function Container67() {
  return (
    <div className="relative shrink-0 size-[10px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10 10">
        <g id="Container">
          <path d={svgPaths.pce69280} fill="var(--fill-0, white)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Container66() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0 w-full" data-name="Container">
      <Container67 />
      <div className="[word-break:break-word] flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[10px] text-white uppercase whitespace-nowrap">
        <p className="leading-[15px]">LAST PING LOCATION</p>
      </div>
    </div>
  );
}

function Container68() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[11px] text-[rgba(255,255,255,0.7)] w-full">
        <p className="leading-[16.5px]">Sector 18, Metro Corridor</p>
      </div>
    </div>
  );
}

function Background3() {
  return (
    <div className="absolute bg-gradient-to-t from-[rgba(0,0,0,0.8)] inset-px to-[rgba(0,0,0,0)]" data-name="Background">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start justify-end p-[12px] relative size-full">
        <Container66 />
        <Container68 />
      </div>
    </div>
  );
}

function MapContext() {
  return (
    <div className="h-[128px] relative rounded-[12px] shrink-0 w-full" data-name="Map Context">
      <div className="content-stretch flex flex-col items-start justify-center overflow-clip p-px relative rounded-[inherit] size-full">
        <Ab6AXuBXnZknmYyJqrgPMdVb3O1Y2LCj6WRvwbu81UwcxWaSyHOt9WYdfgyfdeG9YI1NqfiXYf1ZupsMBwgkl32UmcWv0M6CPcjDxscSojIzag2RkKo8Ak03MIxOcm7NAwFWnUEs46Sx1Uh7ZSv7KxENzefKtVn5LMumIqY0Yw508O7Hpxa8Tx2Kc3V4Wi7DwUrRkNbYfHcMt6Q2FeMyIru3SUoDbGnapw9OqY1S3Ir7SKgCrVfUy />
        <Background3 />
      </div>
      <div aria-hidden className="absolute border border-[rgba(255,255,255,0.1)] border-solid inset-0 pointer-events-none rounded-[12px]" />
    </div>
  );
}

function Container28() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-start relative shrink-0 w-full" data-name="Container">
      <StatusConfidence />
      <PriorityActions />
      <OfficerNotes />
      <IntelligenceSources />
      <MapContext />
    </div>
  );
}

function SectionInvestigationBriefRight() {
  return (
    <div className="bg-[#0c0e16] relative self-stretch shrink-0 w-[300px]" data-name="Section - Investigation Brief (Right, 30%)">
      <div className="overflow-auto rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col items-start p-[24px] relative size-full">
          <Container28 />
        </div>
      </div>
    </div>
  );
}

function MainContentCanvas() {
  return (
    <div className="content-stretch flex h-[1050.5px] items-start min-h-[1050px] pt-[72px] relative shrink-0 w-full" data-name="Main Content Canvas">
      <SectionWorkspaceLeft />
      <SectionInvestigationBriefRight />
    </div>
  );
}

function Heading1() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Heading 2">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#b4c5ff] text-[24px] whitespace-nowrap">
        <p className="leading-[32px] mb-0">AI</p>
        <p className="leading-[32px] mb-0">Investigation</p>
        <p className="leading-[32px]">Workspace</p>
      </div>
    </div>
  );
}

function Margin1() {
  return (
    <div className="content-stretch flex flex-col items-start pr-[13.42px] pt-[4px] relative shrink-0" data-name="Margin">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#cbd5e1] text-[12px] whitespace-nowrap">
        <p className="leading-[16px] mb-0">Natural Language Crime</p>
        <p className="leading-[16px] mb-0">Investigation powered by</p>
        <p className="leading-[16px] mb-0">Gemini 2.5 Flash and</p>
        <p className="leading-[16px]">LangGraph</p>
      </div>
    </div>
  );
}

function Container71() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px overflow-clip relative" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#6b7280] text-[14px] w-full">
        <p className="leading-[normal]">Search evidence, FIRs, or suspects...</p>
      </div>
    </div>
  );
}

function Input1() {
  return (
    <div className="bg-[#191b23] relative rounded-[9999px] shrink-0 w-full" data-name="Input">
      <div className="flex flex-row justify-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-start justify-center pb-[10px] pl-[40px] pr-[16px] pt-[9px] relative size-full">
          <Container71 />
        </div>
      </div>
    </div>
  );
}

function Container72() {
  return (
    <div className="absolute bottom-[16.67%] content-stretch flex flex-col items-start left-[12px] top-[16.67%]" data-name="Container">
      <div className="relative shrink-0 size-[18px]" data-name="Icon">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
          <path d={svgPaths.p8a35e00} fill="var(--fill-0, #C3C6D7)" id="Icon" />
        </svg>
      </div>
    </div>
  );
}

function Container70() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start max-w-[576px] min-w-px relative" data-name="Container">
      <Input1 />
      <Container72 />
    </div>
  );
}

function Container69() {
  return (
    <div className="flex-[1_0_0] min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[24px] items-center relative size-full">
        <Heading1 />
        <Margin1 />
        <Container70 />
      </div>
    </div>
  );
}

function Container74() {
  return (
    <div className="h-[20px] relative shrink-0 w-[16px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 20">
        <g id="Container">
          <path d={svgPaths.p164b49c0} fill="var(--fill-0, #C3C6D7)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Button14() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0 size-[40px]" data-name="Button">
      <Container74 />
    </div>
  );
}

function Container75() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <div className="[word-break:break-word] flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#22c55e] text-[10px] tracking-[1px] uppercase whitespace-nowrap">
          <p className="leading-[15px]">MODEL V4.2 ONLINE</p>
        </div>
      </div>
    </div>
  );
}

function OverlayBorder8() {
  return (
    <div className="bg-[rgba(34,197,94,0.1)] content-stretch flex gap-[8px] items-center px-[13px] py-[5px] relative rounded-[4px] shrink-0" data-name="Overlay+Border">
      <div aria-hidden className="absolute border border-[rgba(34,197,94,0.2)] border-solid inset-0 pointer-events-none rounded-[4px]" />
      <div className="bg-[#22c55e] relative rounded-[9999px] shrink-0 size-[6px]" data-name="Background" />
      <Container75 />
    </div>
  );
}

function Container76() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Container">
          <path d={svgPaths.p3de21300} fill="var(--fill-0, #BEC6E0)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Container77() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <div className="[word-break:break-word] flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#e1e2ed] text-[14px] whitespace-nowrap">
          <p className="leading-[20px]">Insp. Vikram Singh</p>
        </div>
      </div>
    </div>
  );
}

function VerticalBorder() {
  return (
    <div className="content-stretch flex gap-[7.99px] items-center pl-[17px] relative shrink-0" data-name="VerticalBorder">
      <div aria-hidden className="absolute border-[rgba(255,255,255,0.1)] border-l border-solid inset-0 pointer-events-none" />
      <Container76 />
      <Container77 />
    </div>
  );
}

function Container73() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[16px] items-center relative size-full">
        <Button14 />
        <OverlayBorder8 />
        <VerticalBorder />
      </div>
    </div>
  );
}

function HeaderTopNavBarSharedComponent() {
  return (
    <div className="absolute bg-[#11131b] content-stretch flex h-[72px] items-center justify-between pb-px px-[32px] right-0 top-0 w-[1000px]" data-name="Header - TopNavBar (Shared Component)">
      <div aria-hidden className="absolute border-[rgba(255,255,255,0.05)] border-b border-solid inset-0 pointer-events-none" />
      <Container69 />
      <Container73 />
    </div>
  );
}

function Container79() {
  return (
    <div className="h-[20px] relative shrink-0 w-[16px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 20">
        <g id="Container">
          <path d={svgPaths.p2bdb86e0} fill="var(--fill-0, #B4C5FF)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function OverlayBorder9() {
  return (
    <div className="bg-[rgba(180,197,255,0.2)] content-stretch flex items-center justify-center p-px relative rounded-[8px] shrink-0 size-[40px]" data-name="Overlay+Border">
      <div aria-hidden className="absolute border border-[rgba(180,197,255,0.3)] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <Container79 />
    </div>
  );
}

function Heading() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Heading 1">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#b4c5ff] text-[24px] whitespace-nowrap">
        <p className="leading-[30px]">SentinelAI</p>
      </div>
    </div>
  );
}

function Container81() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#c3c6d7] text-[10px] tracking-[1px] uppercase whitespace-nowrap">
        <p className="leading-[15px]">COMMAND CENTER</p>
      </div>
    </div>
  );
}

function Container80() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[120.66px]" data-name="Container">
      <Heading />
      <Container81 />
    </div>
  );
}

function Container78() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[12px] items-center px-[8px] relative size-full">
          <OverlayBorder9 />
          <Container80 />
        </div>
      </div>
    </div>
  );
}

function Margin2() {
  return (
    <div className="relative shrink-0 w-full" data-name="Margin">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pb-[40px] relative size-full">
        <Container78 />
      </div>
    </div>
  );
}

function Container82() {
  return (
    <div className="relative shrink-0 size-[18px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
        <g id="Container">
          <path d={svgPaths.p20793584} fill="var(--fill-0, #C3C6D7)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Container83() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#c3c6d7] text-[16px] whitespace-nowrap">
        <p className="leading-[24px]">Dashboard</p>
      </div>
    </div>
  );
}

function Link() {
  return (
    <div className="relative rounded-[8px] shrink-0 w-full" data-name="Link">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[12px] items-center px-[12px] py-[10px] relative size-full">
          <Container82 />
          <Container83 />
        </div>
      </div>
    </div>
  );
}

function Container84() {
  return (
    <div className="h-[20px] relative shrink-0 w-[19.012px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19.0118 20">
        <g id="Container">
          <path d={svgPaths.p2d6f5e80} fill="var(--fill-0, #B4C5FF)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Container85() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <div className="[word-break:break-word] flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#b4c5ff] text-[16px] whitespace-nowrap">
          <p className="leading-[24px]">AI Investigation</p>
        </div>
      </div>
    </div>
  );
}

function Link1() {
  return (
    <div className="bg-[rgba(180,197,255,0.05)] relative rounded-[8px] shrink-0 w-full" data-name="Link">
      <div aria-hidden className="absolute border-[#b4c5ff] border-r-2 border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[12px] items-center pl-[12px] pr-[14px] py-[10px] relative size-full">
          <Container84 />
          <Container85 />
        </div>
      </div>
    </div>
  );
}

function Container86() {
  return (
    <div className="h-[16px] relative shrink-0 w-[21.5px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 21.5 16">
        <g id="Container">
          <path d={svgPaths.p34cd900} fill="var(--fill-0, #C3C6D7)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Container87() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#c3c6d7] text-[16px] whitespace-nowrap">
        <p className="leading-[24px]">Cases</p>
      </div>
    </div>
  );
}

function Link2() {
  return (
    <div className="relative rounded-[8px] shrink-0 w-full" data-name="Link">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[12px] items-center px-[12px] py-[10px] relative size-full">
          <Container86 />
          <Container87 />
        </div>
      </div>
    </div>
  );
}

function Container88() {
  return (
    <div className="relative shrink-0 size-[18px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
        <g id="Container">
          <path d={svgPaths.p1f25e00} fill="var(--fill-0, #C3C6D7)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Container89() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#c3c6d7] text-[16px] whitespace-nowrap">
        <p className="leading-[24px]">Crime Map</p>
      </div>
    </div>
  );
}

function Link3() {
  return (
    <div className="relative rounded-[8px] shrink-0 w-full" data-name="Link">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[12px] items-center px-[12px] py-[10px] relative size-full">
          <Container88 />
          <Container89 />
        </div>
      </div>
    </div>
  );
}

function Container90() {
  return (
    <div className="h-[23px] relative shrink-0 w-[24px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 23">
        <g id="Container">
          <path d={svgPaths.p80d2080} fill="var(--fill-0, #C3C6D7)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Container91() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#c3c6d7] text-[16px] whitespace-nowrap">
        <p className="leading-[24px]">Network Analysis</p>
      </div>
    </div>
  );
}

function Link4() {
  return (
    <div className="relative rounded-[8px] shrink-0 w-full" data-name="Link">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[12px] items-center px-[12px] py-[10px] relative size-full">
          <Container90 />
          <Container91 />
        </div>
      </div>
    </div>
  );
}

function Container92() {
  return (
    <div className="relative shrink-0 size-[18px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
        <g id="Container">
          <path d={svgPaths.p4c2b800} fill="var(--fill-0, #C3C6D7)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Container93() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#c3c6d7] text-[16px] whitespace-nowrap">
        <p className="leading-[24px]">Analytics</p>
      </div>
    </div>
  );
}

function Link5() {
  return (
    <div className="relative rounded-[8px] shrink-0 w-full" data-name="Link">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[12px] items-center px-[12px] py-[10px] relative size-full">
          <Container92 />
          <Container93 />
        </div>
      </div>
    </div>
  );
}

function Container94() {
  return (
    <div className="h-[20px] relative shrink-0 w-[16px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 20">
        <g id="Container">
          <path d={svgPaths.pc679c40} fill="var(--fill-0, #C3C6D7)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Container95() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#c3c6d7] text-[16px] whitespace-nowrap">
        <p className="leading-[24px]">Reports</p>
      </div>
    </div>
  );
}

function Link6() {
  return (
    <div className="relative rounded-[8px] shrink-0 w-full" data-name="Link">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[12px] items-center px-[12px] py-[10px] relative size-full">
          <Container94 />
          <Container95 />
        </div>
      </div>
    </div>
  );
}

function Container96() {
  return (
    <div className="h-[20px] relative shrink-0 w-[20.1px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20.1 20">
        <g id="Container">
          <path d={svgPaths.p3cdadd00} fill="var(--fill-0, #C3C6D7)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Container97() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#c3c6d7] text-[16px] whitespace-nowrap">
        <p className="leading-[24px]">Settings</p>
      </div>
    </div>
  );
}

function Link7() {
  return (
    <div className="relative rounded-[8px] shrink-0 w-full" data-name="Link">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[12px] items-center px-[12px] py-[10px] relative size-full">
          <Container96 />
          <Container97 />
        </div>
      </div>
    </div>
  );
}

function Nav() {
  return (
    <div className="flex-[1_0_0] min-h-px relative w-full" data-name="Nav">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[4px] items-start relative size-full">
        <Link />
        <Link1 />
        <Link2 />
        <Link3 />
        <Link4 />
        <Link5 />
        <Link6 />
        <Link7 />
      </div>
    </div>
  );
}

function Background4() {
  return (
    <div className="bg-[#2563eb] content-stretch flex items-center justify-center pb-[12.5px] pt-[11.5px] relative rounded-[4px] shrink-0 size-[40px]" data-name="Background">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[12px] text-center text-white whitespace-nowrap">
        <p className="leading-[16px]">VS</p>
      </div>
    </div>
  );
}

function Container100() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#f8fafc] text-[16px] whitespace-nowrap">
        <p className="leading-[24px]">Insp. Vikram Singh</p>
      </div>
    </div>
  );
}

function Container101() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[10px] tracking-[0.5px] uppercase whitespace-nowrap">
        <p className="leading-[15px]">BADGE #9421 • CMD</p>
      </div>
    </div>
  );
}

function Container99() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[146.53px]" data-name="Container">
      <Container100 />
      <Container101 />
    </div>
  );
}

function Container98() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-row items-center size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[12px] items-center px-[8px] relative size-full">
          <Background4 />
          <Container99 />
        </div>
      </div>
    </div>
  );
}

function Container102() {
  return (
    <div className="h-[11.667px] relative shrink-0 w-[11.725px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11.725 11.6667">
        <g id="Container">
          <path d={svgPaths.p1a3bd300} fill="var(--fill-0, #C3C6D7)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Container103() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#c3c6d7] text-[14px] whitespace-nowrap">
        <p className="leading-[20px]">System Configuration</p>
      </div>
    </div>
  );
}

function Link8() {
  return (
    <div className="relative shrink-0 w-full" data-name="Link">
      <div className="flex flex-row items-center size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[12px] items-center px-[12px] py-[8px] relative size-full">
          <Container102 />
          <Container103 />
        </div>
      </div>
    </div>
  );
}

function HorizontalBorder() {
  return (
    <div className="relative shrink-0 w-full" data-name="HorizontalBorder">
      <div aria-hidden className="absolute border-[#434655] border-solid border-t inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[24px] items-start pt-[25px] relative size-full">
        <Container98 />
        <Link8 />
      </div>
    </div>
  );
}

function AsideSideNavBarSharedComponent() {
  return (
    <div className="absolute bg-[#1d1f27] content-stretch flex flex-col h-[1050px] items-start justify-between left-0 pl-[16px] pr-[17px] py-[24px] top-0 w-[280px]" data-name="Aside - SideNavBar (Shared Component)">
      <div aria-hidden className="absolute border-[rgba(255,255,255,0.05)] border-r border-solid inset-0 pointer-events-none" />
      <Margin2 />
      <Nav />
      <HorizontalBorder />
    </div>
  );
}

export default function SentinelAiAiInvestigationWorkspaceOperationalRefinement() {
  return (
    <div className="content-stretch flex flex-col items-start pl-[280px] relative size-full" style={{ backgroundImage: "linear-gradient(90deg, rgb(2, 8, 23) 0%, rgb(2, 8, 23) 100%), linear-gradient(90deg, rgb(255, 255, 255) 0%, rgb(255, 255, 255) 100%)" }} data-name="SentinelAI - AI Investigation Workspace (Operational Refinement)">
      <MainContentCanvas />
      <HeaderTopNavBarSharedComponent />
      <AsideSideNavBarSharedComponent />
    </div>
  );
}