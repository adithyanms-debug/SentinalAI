import imgSentinelAiDashboard from "@/assets/images/landing-hero-dashboard.png";

function Paragraph() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[7.75px] items-center leading-[0] px-[24px] relative shrink-0 text-center whitespace-nowrap" data-name="Paragraph">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center not-italic relative shrink-0 text-[#94a3b8] text-[16px]">
        <p className="leading-[24px]">database</p>
      </div>
      <div className="flex flex-col font-['JetBrains_Mono:Medium',sans-serif] font-bold justify-center relative shrink-0 text-[#f8fafc] text-[11px] uppercase">
        <p className="leading-[16.5px]">CRIME DATA</p>
      </div>
    </div>
  );
}

function Paragraph1() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[7.75px] items-center leading-[0] px-[24px] relative shrink-0 text-center whitespace-nowrap" data-name="Paragraph">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center not-italic relative shrink-0 text-[#7c3aed] text-[16px]">
        <p className="leading-[24px]">psychology</p>
      </div>
      <div className="flex flex-col font-['JetBrains_Mono:Medium',sans-serif] font-bold justify-center relative shrink-0 text-[#f8fafc] text-[11px] uppercase">
        <p className="leading-[16.5px]">AI ANALYSIS</p>
      </div>
    </div>
  );
}

function Paragraph2() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[7.75px] items-center leading-[0] px-[24px] relative shrink-0 text-center whitespace-nowrap" data-name="Paragraph">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center not-italic relative shrink-0 text-[#b4c5ff] text-[16px]">
        <p className="leading-[24px]">search_check</p>
      </div>
      <div className="flex flex-col font-['JetBrains_Mono:Medium',sans-serif] font-bold justify-center relative shrink-0 text-[#f8fafc] text-[11px] uppercase">
        <p className="leading-[16.5px]">INVESTIGATION</p>
      </div>
    </div>
  );
}

function Paragraph3() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[7.75px] items-center leading-[0] px-[24px] relative shrink-0 text-center whitespace-nowrap" data-name="Paragraph">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center not-italic relative shrink-0 text-[#7c3aed] text-[16px]">
        <p className="leading-[24px]">hub</p>
      </div>
      <div className="flex flex-col font-['JetBrains_Mono:Medium',sans-serif] font-bold justify-center relative shrink-0 text-[#f8fafc] text-[11px] uppercase">
        <p className="leading-[16.5px]">EVIDENCE CORRELATION</p>
      </div>
    </div>
  );
}

function Paragraph4() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[7.75px] items-center leading-[0] px-[24px] relative shrink-0 text-center whitespace-nowrap" data-name="Paragraph">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center not-italic relative shrink-0 text-[#b4c5ff] text-[16px]">
        <p className="leading-[24px]">gavel</p>
      </div>
      <div className="flex flex-col font-['JetBrains_Mono:Medium',sans-serif] font-bold justify-center relative shrink-0 text-[#f8fafc] text-[11px] uppercase">
        <p className="leading-[16.5px]">DECISION SUPPORT</p>
      </div>
    </div>
  );
}

function Container() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-between relative size-full">
        <Paragraph />
        <div className="bg-[rgba(255,255,255,0.1)] h-px relative shrink-0 w-[103.19px]" data-name="Horizontal Divider" />
        <Paragraph1 />
        <div className="bg-[rgba(255,255,255,0.1)] h-px relative shrink-0 w-[103.2px]" data-name="Horizontal Divider" />
        <Paragraph2 />
        <div className="bg-[rgba(255,255,255,0.1)] h-px relative shrink-0 w-[103.19px]" data-name="Horizontal Divider" />
        <Paragraph3 />
        <div className="bg-[rgba(255,255,255,0.1)] h-px relative shrink-0 w-[103.2px]" data-name="Horizontal Divider" />
        <Paragraph4 />
      </div>
    </div>
  );
}

function SectionInvestigationPipeline() {
  return (
    <div className="absolute bg-[#0c0e16] content-stretch flex flex-col items-start left-0 pb-[41px] pt-[40px] px-[32px] right-0 top-[772px]" data-name="Section - Investigation Pipeline">
      <div aria-hidden className="absolute border-[#434655] border-b border-solid inset-0 pointer-events-none" />
      <Container />
    </div>
  );
}

function Heading1() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Heading 2">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#f8fafc] text-[30px] whitespace-nowrap">
        <p className="leading-[38px]">Operational Modules</p>
      </div>
    </div>
  );
}

function Container4() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[16px] whitespace-nowrap">
        <p className="leading-[24px]">Direct access to core intelligence subsystems.</p>
      </div>
    </div>
  );
}

function Container3() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[350.84px]" data-name="Container">
      <Heading1 />
      <Container4 />
    </div>
  );
}

function Container6() {
  return (
    <div className="content-stretch flex flex-col items-start relative self-stretch shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[12px] tracking-[1.2px] uppercase whitespace-nowrap">
        <p className="leading-[16px]">SYSTEM LOAD: 24%</p>
      </div>
    </div>
  );
}

function Container5() {
  return (
    <div className="content-stretch flex h-[16px] items-start relative shrink-0" data-name="Container">
      <Container6 />
    </div>
  );
}

function Container2() {
  return (
    <div className="content-stretch flex items-end justify-between relative shrink-0 w-full" data-name="Container">
      <Container3 />
      <Container5 />
    </div>
  );
}

function Paragraph5() {
  return (
    <div className="relative shrink-0 w-full" data-name="Paragraph">
      <div className="[word-break:break-word] bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start justify-between leading-[0] not-italic relative size-full whitespace-nowrap">
        <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center relative shrink-0 text-[#b4c5ff] text-[16px]">
          <p className="leading-[24px]">dashboard</p>
        </div>
        <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center relative shrink-0 text-[#22c55e] text-[10px]">
          <p className="leading-[15px]">ACTIVE</p>
        </div>
      </div>
    </div>
  );
}

function Heading2() {
  return (
    <div className="relative shrink-0 w-full" data-name="Heading 3">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <div className="[word-break:break-word] flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#e1e2ed] text-[14px] w-full">
          <p className="leading-[20px]">Command Dashboard</p>
        </div>
      </div>
    </div>
  );
}

function Container8() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <div className="[word-break:break-word] flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[12px] w-full">
          <p className="leading-[16px] mb-0">Real-time KPI monitoring and multi-</p>
          <p className="leading-[16px]">agency response oversight.</p>
        </div>
      </div>
    </div>
  );
}

function Button() {
  return (
    <div className="relative shrink-0" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start justify-center pr-[117.14px] relative size-full">
        <div className="[word-break:break-word] flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#b4c5ff] text-[12px] whitespace-nowrap">
          <p className="leading-[16px]">ACCESS MODULE →</p>
        </div>
      </div>
    </div>
  );
}

function BackgroundBorder() {
  return (
    <div className="bg-[#1d1f27] flex-[1_0_0] min-w-px relative rounded-[4px]" data-name="Background+Border">
      <div aria-hidden className="absolute border border-[#434655] border-solid inset-0 pointer-events-none rounded-[4px]" />
      <div className="content-stretch flex flex-col gap-[16px] items-start p-[25px] relative size-full">
        <Paragraph5 />
        <Heading2 />
        <Container8 />
        <Button />
      </div>
    </div>
  );
}

function Paragraph6() {
  return (
    <div className="relative shrink-0 w-full" data-name="Paragraph">
      <div className="[word-break:break-word] bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start justify-between leading-[0] not-italic relative size-full whitespace-nowrap">
        <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center relative shrink-0 text-[#7c3aed] text-[16px]">
          <p className="leading-[24px]">psychology</p>
        </div>
        <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center relative shrink-0 text-[#22c55e] text-[10px]">
          <p className="leading-[15px]">ACTIVE</p>
        </div>
      </div>
    </div>
  );
}

function Heading3() {
  return (
    <div className="relative shrink-0 w-full" data-name="Heading 3">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <div className="[word-break:break-word] flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#e1e2ed] text-[14px] w-full">
          <p className="leading-[20px]">AI Investigation</p>
        </div>
      </div>
    </div>
  );
}

function Container9() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <div className="[word-break:break-word] flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[12px] w-full">
          <p className="leading-[16px] mb-0">Neural pattern matching and automated</p>
          <p className="leading-[16px]">evidence correlation.</p>
        </div>
      </div>
    </div>
  );
}

function Button1() {
  return (
    <div className="relative shrink-0" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start justify-center pr-[117.14px] relative size-full">
        <div className="[word-break:break-word] flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#7c3aed] text-[12px] whitespace-nowrap">
          <p className="leading-[16px]">ACCESS MODULE →</p>
        </div>
      </div>
    </div>
  );
}

function BackgroundBorder1() {
  return (
    <div className="bg-[#1d1f27] flex-[1_0_0] min-w-px relative rounded-[4px]" data-name="Background+Border">
      <div aria-hidden className="absolute border border-[#434655] border-solid inset-0 pointer-events-none rounded-[4px]" />
      <div className="content-stretch flex flex-col gap-[16px] items-start p-[25px] relative size-full">
        <Paragraph6 />
        <Heading3 />
        <Container9 />
        <Button1 />
      </div>
    </div>
  );
}

function Paragraph7() {
  return (
    <div className="relative shrink-0 w-full" data-name="Paragraph">
      <div className="[word-break:break-word] bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start justify-between leading-[0] not-italic relative size-full whitespace-nowrap">
        <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center relative shrink-0 text-[#b4c5ff] text-[16px]">
          <p className="leading-[24px]">map</p>
        </div>
        <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center relative shrink-0 text-[#22c55e] text-[10px]">
          <p className="leading-[15px]">ACTIVE</p>
        </div>
      </div>
    </div>
  );
}

function Heading4() {
  return (
    <div className="relative shrink-0 w-full" data-name="Heading 3">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <div className="[word-break:break-word] flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#e1e2ed] text-[14px] w-full">
          <p className="leading-[20px]">Crime Geometry</p>
        </div>
      </div>
    </div>
  );
}

function Container10() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <div className="[word-break:break-word] flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[12px] w-full">
          <p className="leading-[16px] mb-0">Geospatial temporal analysis and</p>
          <p className="leading-[16px]">predictive hotspot mapping.</p>
        </div>
      </div>
    </div>
  );
}

function Button2() {
  return (
    <div className="relative shrink-0" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start justify-center pr-[117.14px] relative size-full">
        <div className="[word-break:break-word] flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#b4c5ff] text-[12px] whitespace-nowrap">
          <p className="leading-[16px]">ACCESS MODULE →</p>
        </div>
      </div>
    </div>
  );
}

function BackgroundBorder2() {
  return (
    <div className="bg-[#1d1f27] flex-[1_0_0] min-w-px relative rounded-[4px]" data-name="Background+Border">
      <div aria-hidden className="absolute border border-[#434655] border-solid inset-0 pointer-events-none rounded-[4px]" />
      <div className="content-stretch flex flex-col gap-[16px] items-start p-[25px] relative size-full">
        <Paragraph7 />
        <Heading4 />
        <Container10 />
        <Button2 />
      </div>
    </div>
  );
}

function Paragraph8() {
  return (
    <div className="relative shrink-0 w-full" data-name="Paragraph">
      <div className="[word-break:break-word] bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start justify-between leading-[0] not-italic relative size-full whitespace-nowrap">
        <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center relative shrink-0 text-[#7c3aed] text-[16px]">
          <p className="leading-[24px]">hub</p>
        </div>
        <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center relative shrink-0 text-[#22c55e] text-[10px]">
          <p className="leading-[15px]">ACTIVE</p>
        </div>
      </div>
    </div>
  );
}

function Heading5() {
  return (
    <div className="relative shrink-0 w-full" data-name="Heading 3">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <div className="[word-break:break-word] flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#e1e2ed] text-[14px] w-full">
          <p className="leading-[20px]">Nexus Analysis</p>
        </div>
      </div>
    </div>
  );
}

function Container11() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <div className="[word-break:break-word] flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[12px] w-full">
          <p className="leading-[16px] mb-0">Interstate criminal network mapping and</p>
          <p className="leading-[16px]">link analysis.</p>
        </div>
      </div>
    </div>
  );
}

function Button3() {
  return (
    <div className="relative shrink-0" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start justify-center pr-[117.14px] relative size-full">
        <div className="[word-break:break-word] flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#7c3aed] text-[12px] whitespace-nowrap">
          <p className="leading-[16px]">ACCESS MODULE →</p>
        </div>
      </div>
    </div>
  );
}

function BackgroundBorder3() {
  return (
    <div className="bg-[#1d1f27] flex-[1_0_0] min-w-px relative rounded-[4px]" data-name="Background+Border">
      <div aria-hidden className="absolute border border-[#434655] border-solid inset-0 pointer-events-none rounded-[4px]" />
      <div className="content-stretch flex flex-col gap-[16px] items-start p-[25px] relative size-full">
        <Paragraph8 />
        <Heading5 />
        <Container11 />
        <Button3 />
      </div>
    </div>
  );
}

function Container7() {
  return (
    <div className="content-stretch flex gap-[24px] items-start justify-center relative shrink-0 w-full" data-name="Container">
      <BackgroundBorder />
      <BackgroundBorder1 />
      <BackgroundBorder2 />
      <BackgroundBorder3 />
    </div>
  );
}

function Container1() {
  return (
    <div className="content-stretch flex flex-col gap-[32px] items-start max-w-[1280px] relative shrink-0 w-full" data-name="Container">
      <Container2 />
      <Container7 />
    </div>
  );
}

function SectionPlatformModules() {
  return (
    <div className="absolute bg-[#11131b] content-stretch flex flex-col items-start left-0 px-[32px] py-[40px] right-0 top-[901.5px]" data-name="Section - Platform Modules">
      <Container1 />
    </div>
  );
}

function Heading6() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Heading 2">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#f8fafc] text-[30px] w-full">
        <p className="leading-[38px]">{`Data Sovereignty & Compliance`}</p>
      </div>
    </div>
  );
}

function Container14() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[16px] w-full">
        <p className="leading-[24px] mb-0">The portal operates under strict regulatory frameworks for public safety</p>
        <p className="leading-[24px]">data handling and investigative privilege.</p>
      </div>
    </div>
  );
}

function Container16() {
  return (
    <div className="relative self-stretch shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <div className="[word-break:break-word] flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#b4c5ff] text-[16px] whitespace-nowrap">
          <p className="leading-[24px]">verified_user</p>
        </div>
      </div>
    </div>
  );
}

function Container18() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#f8fafc] text-[12px] whitespace-nowrap">
        <p className="leading-[16px]">CJIS Compliant</p>
      </div>
    </div>
  );
}

function Container19() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[10px] whitespace-nowrap">
        <p className="leading-[15px]">Federal data standards</p>
      </div>
    </div>
  );
}

function Container17() {
  return (
    <div className="relative self-stretch shrink-0 w-[108.27px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Container18 />
        <Container19 />
      </div>
    </div>
  );
}

function BackgroundBorder4() {
  return (
    <div className="bg-[#191b23] flex-[1_0_0] h-[65px] min-w-px relative rounded-[4px]" data-name="Background+Border">
      <div aria-hidden className="absolute border border-[#434655] border-solid inset-0 pointer-events-none rounded-[4px]" />
      <div className="content-stretch flex gap-[16px] items-start p-[17px] relative size-full">
        <Container16 />
        <Container17 />
      </div>
    </div>
  );
}

function Container20() {
  return (
    <div className="relative self-stretch shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <div className="[word-break:break-word] flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#b4c5ff] text-[16px] whitespace-nowrap">
          <p className="leading-[24px]">key</p>
        </div>
      </div>
    </div>
  );
}

function Container22() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#f8fafc] text-[12px] whitespace-nowrap">
        <p className="leading-[16px]">FIPS 140-2</p>
      </div>
    </div>
  );
}

function Container23() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[10px] whitespace-nowrap">
        <p className="leading-[15px]">Level 3 Encryption</p>
      </div>
    </div>
  );
}

function Container21() {
  return (
    <div className="relative self-stretch shrink-0 w-[87.67px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Container22 />
        <Container23 />
      </div>
    </div>
  );
}

function BackgroundBorder5() {
  return (
    <div className="bg-[#191b23] flex-[1_0_0] h-[65px] min-w-px relative rounded-[4px]" data-name="Background+Border">
      <div aria-hidden className="absolute border border-[#434655] border-solid inset-0 pointer-events-none rounded-[4px]" />
      <div className="content-stretch flex gap-[16px] items-start p-[17px] relative size-full">
        <Container20 />
        <Container21 />
      </div>
    </div>
  );
}

function Container15() {
  return (
    <div className="content-stretch flex gap-[16px] items-start justify-center relative shrink-0 w-full" data-name="Container">
      <BackgroundBorder4 />
      <BackgroundBorder5 />
    </div>
  );
}

function Container13() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[24px] items-start min-w-px relative" data-name="Container">
      <Heading6 />
      <Container14 />
      <Container15 />
    </div>
  );
}

function Heading7() {
  return (
    <div className="relative shrink-0 w-full" data-name="Heading 4">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <div className="[word-break:break-word] flex flex-col font-['JetBrains_Mono:Medium',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#b4c5ff] text-[12px] tracking-[1.2px] uppercase w-full">
          <p className="leading-[16px]">ACTIVE AUDIT LOG</p>
        </div>
      </div>
    </div>
  );
}

function Container25() {
  return (
    <div className="relative self-stretch shrink-0 w-[96px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <div className="[word-break:break-word] flex flex-col font-['JetBrains_Mono:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#b4c5ff] text-[11px] whitespace-nowrap">
          <p className="leading-[16.5px]">[14:20:12]</p>
        </div>
      </div>
    </div>
  );
}

function Container26() {
  return (
    <div className="relative self-stretch shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <div className="[word-break:break-word] flex flex-col font-['JetBrains_Mono:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#94a3b8] text-[11px] whitespace-nowrap">
          <p className="leading-[16.5px]">AUTH_SUCCESS: User #9421 session initialized</p>
        </div>
      </div>
    </div>
  );
}

function HorizontalBorder() {
  return (
    <div className="content-stretch flex gap-[24px] h-[26px] items-start pb-[9px] relative shrink-0 w-full" data-name="HorizontalBorder">
      <div aria-hidden className="absolute border-[#434655] border-b border-solid inset-0 pointer-events-none" />
      <Container25 />
      <Container26 />
    </div>
  );
}

function Container27() {
  return (
    <div className="relative self-stretch shrink-0 w-[96px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <div className="[word-break:break-word] flex flex-col font-['JetBrains_Mono:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#b4c5ff] text-[11px] whitespace-nowrap">
          <p className="leading-[16.5px]">[13:58:05]</p>
        </div>
      </div>
    </div>
  );
}

function Container28() {
  return (
    <div className="relative self-stretch shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <div className="[word-break:break-word] flex flex-col font-['JetBrains_Mono:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#94a3b8] text-[11px] whitespace-nowrap">
          <p className="leading-[16.5px]">DB_SYNC: Karnataka Region primary completed</p>
        </div>
      </div>
    </div>
  );
}

function HorizontalBorder1() {
  return (
    <div className="content-stretch flex gap-[24px] h-[26px] items-start pb-[9px] relative shrink-0 w-full" data-name="HorizontalBorder">
      <div aria-hidden className="absolute border-[#434655] border-b border-solid inset-0 pointer-events-none" />
      <Container27 />
      <Container28 />
    </div>
  );
}

function Container29() {
  return (
    <div className="relative self-stretch shrink-0 w-[96px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <div className="[word-break:break-word] flex flex-col font-['JetBrains_Mono:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#7c3aed] text-[11px] whitespace-nowrap">
          <p className="leading-[16.5px]">[13:45:00]</p>
        </div>
      </div>
    </div>
  );
}

function Container30() {
  return (
    <div className="relative self-stretch shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <div className="[word-break:break-word] flex flex-col font-['JetBrains_Mono:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#94a3b8] text-[11px] whitespace-nowrap">
          <p className="leading-[16.5px]">AI_CORRELATION: Cluster #902 updated</p>
        </div>
      </div>
    </div>
  );
}

function HorizontalBorder2() {
  return (
    <div className="content-stretch flex gap-[24px] h-[26px] items-start pb-[9px] relative shrink-0 w-full" data-name="HorizontalBorder">
      <div aria-hidden className="absolute border-[#434655] border-b border-solid inset-0 pointer-events-none" />
      <Container29 />
      <Container30 />
    </div>
  );
}

function Container32() {
  return (
    <div className="content-stretch flex flex-col items-start relative self-stretch shrink-0 w-[96px]" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['JetBrains_Mono:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#b4c5ff] text-[11px] whitespace-nowrap">
        <p className="leading-[16.5px]">[12:10:45]</p>
      </div>
    </div>
  );
}

function Container33() {
  return (
    <div className="content-stretch flex flex-col items-start relative self-stretch shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['JetBrains_Mono:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#94a3b8] text-[11px] whitespace-nowrap">
        <p className="leading-[16.5px]">REPORT_GEN: Weekly summary transmitted</p>
      </div>
    </div>
  );
}

function Container31() {
  return (
    <div className="content-stretch flex gap-[24px] h-[17px] items-start relative shrink-0 w-full" data-name="Container">
      <Container32 />
      <Container33 />
    </div>
  );
}

function Container24() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[16px] items-start relative size-full">
        <HorizontalBorder />
        <HorizontalBorder1 />
        <HorizontalBorder2 />
        <Container31 />
      </div>
    </div>
  );
}

function BackgroundBorder6() {
  return (
    <div className="bg-[#282a32] flex-[1_0_0] min-w-px relative rounded-[12px]" data-name="Background+Border">
      <div aria-hidden className="absolute border border-[#434655] border-solid inset-0 pointer-events-none rounded-[12px]" />
      <div className="content-stretch flex flex-col gap-[24px] items-start p-[33px] relative size-full">
        <Heading7 />
        <Container24 />
      </div>
    </div>
  );
}

function Container12() {
  return (
    <div className="max-w-[1280px] relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[64px] items-center justify-center max-w-[inherit] relative size-full">
        <Container13 />
        <BackgroundBorder6 />
      </div>
    </div>
  );
}

function SectionSecurityProtocols() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-0 pb-[40px] pt-[41px] px-[32px] right-0 top-[1265.5px]" data-name="Section - Security Protocols">
      <div aria-hidden className="absolute border-[#434655] border-solid border-t inset-0 pointer-events-none" />
      <Container12 />
    </div>
  );
}

function Container38() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#b4c5ff] text-[14px] whitespace-nowrap">
        <p className="leading-[20px]">security</p>
      </div>
    </div>
  );
}

function Container39() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#f8fafc] text-[16px] whitespace-nowrap">
        <p className="leading-[24px]">SentinelAI Systems</p>
      </div>
    </div>
  );
}

function Container37() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full" data-name="Container">
      <Container38 />
      <Container39 />
    </div>
  );
}

function Container40() {
  return (
    <div className="content-stretch flex flex-col items-start pb-[0.755px] relative shrink-0 w-full" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[11px] whitespace-nowrap">
        <p className="leading-[17.88px] mb-0">Classified Enterprise Environment. This system is for</p>
        <p className="leading-[17.88px] mb-0">authorized personnel only. All activities are monitored and</p>
        <p className="leading-[17.88px]">logged. Unauthorized access is prohibited by federal law.</p>
      </div>
    </div>
  );
}

function Container36() {
  return (
    <div className="content-stretch flex flex-col gap-[6.875px] items-start max-w-[320px] relative shrink-0 w-[300.98px]" data-name="Container">
      <Container37 />
      <Container40 />
    </div>
  );
}

function Container43() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[10px] tracking-[1px] uppercase w-full">
        <p className="leading-[15px]">INTERNAL RESOURCE</p>
      </div>
    </div>
  );
}

function Margin() {
  return (
    <div className="content-stretch flex flex-col items-start pb-[8px] relative shrink-0 w-full" data-name="Margin">
      <Container43 />
    </div>
  );
}

function Link() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Link">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[12px] whitespace-nowrap">
        <p className="leading-[16px]">System Status</p>
      </div>
    </div>
  );
}

function Link1() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Link">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[12px] whitespace-nowrap">
        <p className="leading-[16px]">Admin Console</p>
      </div>
    </div>
  );
}

function Link2() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Link">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[12px] whitespace-nowrap">
        <p className="leading-[16px]">Audit Archive</p>
      </div>
    </div>
  );
}

function Container42() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-[86px]" data-name="Container">
      <Margin />
      <Link />
      <Link1 />
      <Link2 />
    </div>
  );
}

function Container45() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[10px] tracking-[1px] uppercase w-full">
        <p className="leading-[15px]">DOCUMENTATION</p>
      </div>
    </div>
  );
}

function Margin1() {
  return (
    <div className="content-stretch flex flex-col items-start pb-[8px] relative shrink-0 w-full" data-name="Margin">
      <Container45 />
    </div>
  );
}

function Link3() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Link">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[12px] whitespace-nowrap">
        <p className="leading-[16px]">Operational Manual</p>
      </div>
    </div>
  );
}

function Link4() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Link">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[12px] whitespace-nowrap">
        <p className="leading-[16px]">Security Protocol</p>
      </div>
    </div>
  );
}

function Link5() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Link">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[12px] whitespace-nowrap">
        <p className="leading-[16px]">API Specification</p>
      </div>
    </div>
  );
}

function Container44() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-[110.33px]" data-name="Container">
      <Margin1 />
      <Link3 />
      <Link4 />
      <Link5 />
    </div>
  );
}

function Container41() {
  return (
    <div className="content-stretch flex gap-[40px] items-start relative shrink-0" data-name="Container">
      <Container42 />
      <Container44 />
    </div>
  );
}

function Container35() {
  return (
    <div className="content-stretch flex items-start justify-between relative shrink-0 w-full" data-name="Container">
      <Container36 />
      <Container41 />
    </div>
  );
}

function Container46() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <div className="[word-break:break-word] flex flex-col font-['JetBrains_Mono:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#94a3b8] text-[10px] whitespace-nowrap">
          <p className="leading-[15px]">© 2024 SENTINELAI OPERATIONAL PORTAL</p>
        </div>
      </div>
    </div>
  );
}

function Container47() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[16px] items-center relative size-full">
        <div className="bg-[#22c55e] relative rounded-[9999px] shrink-0 size-[6px]" data-name="Background" />
        <div className="[word-break:break-word] flex flex-col font-['JetBrains_Mono:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#94a3b8] text-[10px] whitespace-nowrap">
          <p className="leading-[15px]">NODE: DC-SOUTH-01</p>
        </div>
      </div>
    </div>
  );
}

function HorizontalBorder3() {
  return (
    <div className="content-stretch flex items-center justify-between pt-[25px] relative shrink-0 w-full" data-name="HorizontalBorder">
      <div aria-hidden className="absolute border-[#434655] border-solid border-t inset-0 pointer-events-none" />
      <Container46 />
      <Container47 />
    </div>
  );
}

function Container34() {
  return (
    <div className="max-w-[1280px] relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[40px] items-start max-w-[inherit] px-[32px] relative size-full">
        <Container35 />
        <HorizontalBorder3 />
      </div>
    </div>
  );
}

function PortalFooter() {
  return (
    <div className="absolute bg-[#0c0e16] content-stretch flex flex-col items-start left-0 pb-[40px] pt-[41px] right-0 top-[1593.5px]" data-name="Portal Footer">
      <div aria-hidden className="absolute border-[#434655] border-solid border-t inset-0 pointer-events-none" />
      <Container34 />
    </div>
  );
}

function Container51() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <div className="[word-break:break-word] flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#7c3aed] text-[14px] whitespace-nowrap">
          <p className="leading-[20px]">psychology</p>
        </div>
      </div>
    </div>
  );
}

function Container52() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <div className="[word-break:break-word] flex flex-col font-['JetBrains_Mono:Medium',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#7c3aed] text-[12px] uppercase whitespace-nowrap">
          <p className="leading-[16px]">AI CORE V4.2 ONLINE</p>
        </div>
      </div>
    </div>
  );
}

function OverlayBorder() {
  return (
    <div className="bg-[rgba(124,58,237,0.1)] relative rounded-[4px] self-stretch shrink-0" data-name="Overlay+Border">
      <div aria-hidden className="absolute border border-[rgba(124,58,237,0.2)] border-solid inset-0 pointer-events-none rounded-[4px]" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[8px] items-center px-[17px] py-[5px] relative size-full">
          <Container51 />
          <Container52 />
        </div>
      </div>
    </div>
  );
}

function Container53() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <div className="[word-break:break-word] flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#b4c5ff] text-[14px] whitespace-nowrap">
          <p className="leading-[20px]">database</p>
        </div>
      </div>
    </div>
  );
}

function Container54() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <div className="[word-break:break-word] flex flex-col font-['JetBrains_Mono:Medium',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#b4c5ff] text-[12px] uppercase whitespace-nowrap">
          <p className="leading-[16px]">DB CONNECTED</p>
        </div>
      </div>
    </div>
  );
}

function OverlayBorder1() {
  return (
    <div className="bg-[rgba(180,197,255,0.1)] relative rounded-[4px] self-stretch shrink-0" data-name="Overlay+Border">
      <div aria-hidden className="absolute border border-[rgba(180,197,255,0.2)] border-solid inset-0 pointer-events-none rounded-[4px]" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[8px] items-center px-[17px] py-[5px] relative size-full">
          <Container53 />
          <Container54 />
        </div>
      </div>
    </div>
  );
}

function Container50() {
  return (
    <div className="content-stretch flex gap-[16px] h-[30px] items-start relative shrink-0 w-full" data-name="Container">
      <OverlayBorder />
      <OverlayBorder1 />
    </div>
  );
}

function Heading() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Heading 1">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#f8fafc] text-[48px] w-full">
        <p className="leading-[60px] mb-0">{`National Intelligence &`}</p>
        <p className="leading-[60px] mb-0 text-[#b4c5ff]">Operational Decision</p>
        <p className="leading-[60px] text-[#b4c5ff]">Support</p>
      </div>
    </div>
  );
}

function Container56() {
  return (
    <div className="content-stretch flex flex-col items-start max-w-[512px] relative shrink-0 w-[512px]" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[16px] whitespace-nowrap">
        <p className="leading-[24px] mb-0">National-grade analytical environment for case synthesis, criminal</p>
        <p className="leading-[24px] mb-0">network mapping, and predictive spatial intelligence. Secure data-</p>
        <p className="leading-[24px]">interchange for law enforcement operations.</p>
      </div>
    </div>
  );
}

function Container55() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-name="Container">
      <Heading />
      <Container56 />
    </div>
  );
}

function Container58() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#002a78] text-[16px] text-center whitespace-nowrap">
        <p className="leading-[24px]">rocket_launch</p>
      </div>
    </div>
  );
}

function Button4() {
  return (
    <div className="bg-[#b4c5ff] content-stretch flex gap-[16px] items-center px-[40px] py-[25px] relative rounded-[4px] shrink-0" data-name="Button">
      <div className="absolute bg-[rgba(255,255,255,0)] inset-0 rounded-[4px] shadow-[0px_10px_15px_-3px_rgba(0,0,0,0.1),0px_4px_6px_-4px_rgba(0,0,0,0.1)]" data-name="Button:shadow" />
      <Container58 />
      <div className="[word-break:break-word] flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#002a78] text-[16px] text-center whitespace-nowrap">
        <p className="leading-[24px]">Launch Platform</p>
      </div>
    </div>
  );
}

function Button5() {
  return (
    <div className="bg-[#1d1f27] content-stretch flex flex-col items-center justify-center px-[41px] py-[25px] relative rounded-[4px] shrink-0" data-name="Button">
      <div aria-hidden className="absolute border border-[#434655] border-solid inset-0 pointer-events-none rounded-[4px]" />
      <div className="[word-break:break-word] flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#f8fafc] text-[16px] text-center whitespace-nowrap">
        <p className="leading-[24px]">Technical Specs</p>
      </div>
    </div>
  );
}

function Container57() {
  return (
    <div className="content-stretch flex gap-[16px] items-start pt-[16px] relative shrink-0 w-full" data-name="Container">
      <Button4 />
      <Button5 />
    </div>
  );
}

function Container49() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[24px] items-start min-w-px relative" data-name="Container">
      <Container50 />
      <Container55 />
      <Container57 />
    </div>
  );
}

function SentinelAiDashboard() {
  return (
    <div className="aspect-[586/586] relative shrink-0 w-full" data-name="SentinelAI Dashboard">
      <div className="absolute bg-clip-padding border-0 border-[transparent] border-solid inset-0 overflow-hidden pointer-events-none">
        <img alt="" className="absolute left-0 max-w-none size-full top-0" src={imgSentinelAiDashboard} />
      </div>
    </div>
  );
}

function BackgroundBorderShadow() {
  return (
    <div className="bg-[#191b23] relative rounded-[12px] shrink-0 w-full" data-name="Background+Border+Shadow">
      <div className="content-stretch flex flex-col items-start overflow-clip pb-px pt-[24px] px-px relative rounded-[inherit] size-full">
        <SentinelAiDashboard />
        <div className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] left-[9px] not-italic text-[14px] text-[rgba(255,255,255,0.3)] top-[11px] tracking-[2px] whitespace-nowrap">
          <p className="leading-[14px]">•••</p>
        </div>
      </div>
      <div aria-hidden className="absolute border-[#282a32] border-b border-l border-r border-solid border-t-24 inset-0 pointer-events-none rounded-[12px] shadow-[0px_25px_50px_-12px_rgba(0,0,0,0.25)]" />
    </div>
  );
}

function DashboardPreview() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative" data-name="Dashboard Preview">
      <div className="absolute bg-gradient-to-r blur-[12px] from-[rgba(180,197,255,0.2)] inset-[-4px] opacity-50 to-[rgba(124,58,237,0.2)]" data-name="Gradient+Blur" />
      <BackgroundBorderShadow />
    </div>
  );
}

function Container48() {
  return (
    <div className="flex-[1_0_0] max-w-[1280px] min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[40px] items-center justify-center max-w-[inherit] py-[40px] relative size-full">
        <Container49 />
        <DashboardPreview />
      </div>
    </div>
  );
}

function SplitHeroSection() {
  return (
    <div className="absolute content-stretch flex items-center justify-center left-0 min-h-[700px] pb-[5px] pt-[4px] px-[32px] right-0 top-[72px]" style={{ backgroundImage: "url(\"data:image/svg+xml;utf8,<svg viewBox='0 0 1280 700' xmlns='http://www.w3.org/2000/svg' preserveAspectRatio='none'><rect x='0' y='0' height='100%' width='100%' fill='url(%23grad)' opacity='1'/><defs><radialGradient id='grad' gradientUnits='userSpaceOnUse' cx='0' cy='0' r='10' gradientTransform='matrix(102.09 0 0 102.24 896 210)'><stop stop-color='rgba(37,99,235,0.08)' offset='0'/><stop stop-color='rgba(37,99,235,0)' offset='0.5'/></radialGradient></defs></svg>\")" }} data-name="Split Hero Section">
      <div aria-hidden className="absolute border-[#434655] border-b border-solid inset-0 pointer-events-none" />
      <Container48 />
    </div>
  );
}

function Main() {
  return (
    <div className="h-[1849.5px] relative shrink-0 w-full" data-name="Main">
      <SectionInvestigationPipeline />
      <SectionPlatformModules />
      <SectionSecurityProtocols />
      <PortalFooter />
      <SplitHeroSection />
    </div>
  );
}

function Container61() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#b4c5ff] text-[16px] whitespace-nowrap">
        <p className="leading-[24px]">security</p>
      </div>
    </div>
  );
}

function Container62() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#f8fafc] text-[24px] tracking-[-0.6px] whitespace-nowrap">
        <p className="leading-[32px]">SentinelAI Portal</p>
      </div>
    </div>
  );
}

function Container60() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-name="Container">
      <Container61 />
      <Container62 />
    </div>
  );
}

function Container63() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <div className="[word-break:break-word] flex flex-col font-['JetBrains_Mono:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#94a3b8] text-[12px] tracking-[1.2px] uppercase whitespace-nowrap">
          <p className="leading-[16px]">AUTHORIZED ACCESS ONLY</p>
        </div>
      </div>
    </div>
  );
}

function VerticalBorder() {
  return (
    <div className="content-stretch flex items-center pl-[25px] relative shrink-0" data-name="VerticalBorder">
      <div aria-hidden className="absolute border-[#434655] border-l border-solid inset-0 pointer-events-none" />
      <Container63 />
    </div>
  );
}

function Container59() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[40px] items-center relative size-full">
        <Container60 />
        <VerticalBorder />
      </div>
    </div>
  );
}

function Container65() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <div className="[word-break:break-word] flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#22c55e] text-[10px] uppercase whitespace-nowrap">
          <p className="leading-[15px]">SYSTEM ACTIVE</p>
        </div>
      </div>
    </div>
  );
}

function OverlayBorder2() {
  return (
    <div className="bg-[rgba(34,197,94,0.1)] content-stretch flex gap-[8px] items-center px-[9px] py-[5px] relative rounded-[4px] shrink-0" data-name="Overlay+Border">
      <div aria-hidden className="absolute border border-[rgba(34,197,94,0.2)] border-solid inset-0 pointer-events-none rounded-[4px]" />
      <div className="bg-[#22c55e] relative rounded-[9999px] shrink-0 size-[6px]" data-name="Background" />
      <Container65 />
    </div>
  );
}

function Button6() {
  return (
    <div className="bg-[#282a32] content-stretch flex flex-col items-center justify-center px-[25px] py-[9px] relative rounded-[4px] shrink-0" data-name="Button">
      <div aria-hidden className="absolute border border-[#434655] border-solid inset-0 pointer-events-none rounded-[4px]" />
      <div className="[word-break:break-word] flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#e1e2ed] text-[16px] text-center whitespace-nowrap">
        <p className="leading-[24px]">Officer Login</p>
      </div>
    </div>
  );
}

function Container64() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[16px] items-center relative size-full">
        <OverlayBorder2 />
        <Button6 />
      </div>
    </div>
  );
}

function TopNavBarSimplifiedForPortal() {
  return (
    <div className="absolute bg-[#0c0e16] content-stretch flex h-[72px] items-center justify-between left-0 pb-px px-[32px] top-0 w-[1280px]" data-name="TopNavBar (Simplified for Portal)">
      <div aria-hidden className="absolute border-[#434655] border-b border-solid inset-0 pointer-events-none" />
      <Container59 />
      <Container64 />
    </div>
  );
}

export default function SentinelAiPublicIntelligencePortalRefined() {
  return (
    <div className="content-stretch flex flex-col items-start relative size-full" style={{ backgroundImage: "linear-gradient(90deg, rgb(12, 14, 22) 0%, rgb(12, 14, 22) 100%), linear-gradient(90deg, rgb(255, 255, 255) 0%, rgb(255, 255, 255) 100%)" }} data-name="SentinelAI - Public Intelligence Portal (Refined)">
      <Main />
      <TopNavBarSimplifiedForPortal />
    </div>
  );
}