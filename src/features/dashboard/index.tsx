import svgPaths from "@/assets/icons/generated/svg-71mj8nhn35";
import imgMapVisual from "@/assets/images/dashboard-map-visual.png";

function Container1() {
  return (
    <div className="flex-[1_0_0] min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start overflow-clip relative rounded-[inherit] size-full">
        <div className="[word-break:break-word] flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#6b7280] text-[14px] w-full">
          <p className="leading-[normal]">Search FIRs, Suspect IDs, or Geospatial coordinates...</p>
        </div>
      </div>
    </div>
  );
}

function Input() {
  return (
    <div className="bg-[#191b23] relative rounded-[8px] shrink-0 w-full" data-name="Input">
      <div className="flex flex-row justify-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-start justify-center pb-[13px] pt-[12px] px-[41px] relative size-full">
          <Container1 />
        </div>
      </div>
      <div aria-hidden className="absolute border border-[#434655] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Container2() {
  return (
    <div className="absolute bottom-[16.67%] content-stretch flex flex-col items-start left-[16px] top-[16.67%]" data-name="Container">
      <div className="relative shrink-0 size-[13.5px]" data-name="Icon">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.5 13.5">
          <path d={svgPaths.p2500af80} fill="var(--fill-0, #94A3B8)" id="Icon" />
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
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <div className="[word-break:break-word] flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#22c55e] text-[10px] tracking-[1px] uppercase whitespace-nowrap">
          <p className="leading-[15px]">MODEL V4.2 ONLINE</p>
        </div>
      </div>
    </div>
  );
}

function OverlayBorder() {
  return (
    <div className="bg-[rgba(34,197,94,0.1)] content-stretch flex gap-[8px] items-center px-[13px] py-[5px] relative rounded-[8px] shrink-0" data-name="Overlay+Border">
      <div aria-hidden className="absolute border border-[rgba(34,197,94,0.2)] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="bg-[#22c55e] relative rounded-[9999px] shrink-0 size-[6px]" data-name="Background" />
      <Container4 />
    </div>
  );
}

function Container5() {
  return (
    <div className="h-[20px] relative shrink-0 w-[16px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 20">
        <g id="Container">
          <path d={svgPaths.p164b49c0} fill="var(--fill-0, #94A3B8)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Background() {
  return (
    <div className="absolute bg-[#ef4444] content-stretch flex items-center justify-center right-[3.99px] rounded-[9999px] size-[14px] top-[4px]" data-name="Background">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[8px] text-center text-white whitespace-nowrap">
        <p className="leading-[12px]">12</p>
      </div>
    </div>
  );
}

function Button() {
  return (
    <div className="relative shrink-0" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center justify-center pb-[12px] pt-[6px] px-[6px] relative size-full">
        <Container5 />
        <Background />
      </div>
    </div>
  );
}

function Container6() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Container">
          <path d={svgPaths.p2816f2c0} fill="var(--fill-0, #94A3B8)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Button1() {
  return (
    <div className="relative shrink-0" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center justify-center pb-[12px] pt-[6px] px-[6px] relative size-full">
        <Container6 />
      </div>
    </div>
  );
}

function VerticalBorder() {
  return (
    <div className="content-stretch flex gap-[15.99px] items-center pl-[33px] relative shrink-0" data-name="VerticalBorder">
      <div aria-hidden className="absolute border-[#434655] border-l border-solid inset-0 pointer-events-none" />
      <Button />
      <Button1 />
    </div>
  );
}

function Container3() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[32px] items-center relative size-full">
        <OverlayBorder />
        <VerticalBorder />
      </div>
    </div>
  );
}

function HeaderTopNavBarComponent() {
  return (
    <div className="backdrop-blur-[6px] bg-[rgba(12,14,22,0.9)] h-[72px] relative shrink-0 w-full z-[2]" data-name="Header - TopNavBar Component">
      <div aria-hidden className="absolute border-[#434655] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between pb-px px-[32px] relative size-full">
          <Container />
          <Container3 />
        </div>
      </div>
    </div>
  );
}

function Heading1() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Heading 2">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#f8fafc] text-[36px] whitespace-nowrap">
        <p className="leading-[44px]">Operational Command Center</p>
      </div>
    </div>
  );
}

function Container8() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#cbd5e1] text-[16px] whitespace-nowrap">
        <p className="leading-[24px]">Strategic intelligence and multi-agency response oversight.</p>
      </div>
    </div>
  );
}

function Container7() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-[521.94px]" data-name="Container">
      <Heading1 />
      <Container8 />
    </div>
  );
}

function Container10() {
  return (
    <div className="relative shrink-0 size-[9.333px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9.33333 9.33333">
        <g id="Container">
          <path d={svgPaths.p21f4d300} fill="var(--fill-0, #F8FAFC)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Button2() {
  return (
    <div className="bg-[#1d1f27] content-stretch flex gap-[16px] items-center px-[25px] py-[11px] relative rounded-[8px] shrink-0" data-name="Button">
      <div aria-hidden className="absolute border border-[#434655] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <Container10 />
      <div className="[word-break:break-word] flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#f8fafc] text-[14px] text-center whitespace-nowrap">
        <p className="leading-[20px]">GENERATE BRIEF</p>
      </div>
    </div>
  );
}

function Container11() {
  return (
    <div className="relative shrink-0 size-[8.167px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8.16667 8.16667">
        <g id="Container">
          <path d={svgPaths.p10ad69c0} fill="var(--fill-0, #002A78)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Button3() {
  return (
    <div className="bg-[#b4c5ff] content-stretch flex gap-[15.99px] items-center pb-[11px] pt-[10.5px] px-[24px] relative rounded-[8px] shrink-0" data-name="Button">
      <Container11 />
      <div className="[word-break:break-word] flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#002a78] text-[14px] text-center whitespace-nowrap">
        <p className="leading-[20px]">INITIALIZE CASE</p>
      </div>
    </div>
  );
}

function Container9() {
  return (
    <div className="content-stretch flex gap-[16.01px] items-start relative shrink-0" data-name="Container">
      <Button2 />
      <Button3 />
    </div>
  );
}

function PageHeader() {
  return (
    <div className="content-stretch flex items-end justify-between relative shrink-0 w-full" data-name="Page Header">
      <Container7 />
      <Container9 />
    </div>
  );
}

function Paragraph() {
  return (
    <div className="content-stretch flex gap-[16px] items-baseline relative shrink-0 w-full" data-name="Paragraph">
      <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center relative shrink-0 text-[#f8fafc] text-[30px]">
        <p className="leading-[30px]">1,284</p>
      </div>
      <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center relative shrink-0 text-[#22c55e] text-[12px]">
        <p className="leading-[16px]">+5.2%</p>
      </div>
    </div>
  );
}

function Container13() {
  return (
    <div className="[word-break:break-word] absolute content-stretch flex flex-col gap-[8px] items-start leading-[0] left-0 not-italic top-0 whitespace-nowrap" data-name="Container">
      <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center relative shrink-0 text-[#94a3b8] text-[16px] tracking-[0.8px] uppercase">
        <p className="leading-[24px] mb-0">ACTIVE</p>
        <p className="leading-[24px]">INVESTIGATIONS</p>
      </div>
      <Paragraph />
    </div>
  );
}

function Overlay() {
  return (
    <div className="absolute h-[34px] left-[147.28px] top-0 w-[36.85px]" data-name="Overlay">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 36.85 34">
        <g id="Overlay">
          <rect fill="var(--fill-0, #B4C5FF)" fillOpacity="0.1" height="34" rx="8" width="36.85" />
          <path d={svgPaths.p2cf66200} fill="var(--fill-0, #B4C5FF)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Container12() {
  return (
    <div className="h-[86px] relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Container13 />
        <Overlay />
      </div>
    </div>
  );
}

function Svg() {
  return (
    <div className="flex-[1_0_0] h-full min-w-px relative" data-name="SVG">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 166 32">
        <g id="SVG">
          <path d={svgPaths.p1e2eb700} id="Vector" stroke="var(--stroke-0, #B4C5FF)" strokeWidth="3.2" />
        </g>
      </svg>
    </div>
  );
}

function Container14() {
  return (
    <div className="content-stretch flex h-[32px] items-end justify-center relative shrink-0 w-full" data-name="Container">
      <Svg />
    </div>
  );
}

function Margin() {
  return (
    <div className="h-[56px] relative shrink-0 w-full" data-name="Margin">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[24px] relative size-full">
        <Container14 />
      </div>
    </div>
  );
}

function ActiveInvestigations() {
  return (
    <div className="bg-[#1d1f27] flex-[1_0_0] min-w-px relative rounded-[8px]" data-name="Active Investigations">
      <div aria-hidden className="absolute border border-[#434655] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="content-stretch flex flex-col items-start justify-between p-[25px] relative size-full">
        <Container12 />
        <Margin />
      </div>
    </div>
  );
}

function Paragraph1() {
  return (
    <div className="content-stretch flex gap-[16px] items-baseline pr-[42.86px] relative shrink-0 text-[#ef4444]" data-name="Paragraph">
      <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center relative shrink-0 text-[30px]">
        <p className="leading-[30px]">12</p>
      </div>
      <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center relative shrink-0 text-[12px]">
        <p className="leading-[16px]">+2.1%</p>
      </div>
    </div>
  );
}

function Container16() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[8px] items-start leading-[0] not-italic relative shrink-0 whitespace-nowrap" data-name="Container">
      <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center relative shrink-0 text-[#94a3b8] text-[16px] tracking-[0.8px] uppercase">
        <p className="leading-[24px] mb-0">CRITICAL</p>
        <p className="leading-[24px]">ALERTS</p>
      </div>
      <Paragraph1 />
    </div>
  );
}

function Overlay1() {
  return (
    <div className="h-[35px] relative shrink-0 w-[38px]" data-name="Overlay">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 38 35">
        <g id="Overlay">
          <rect fill="var(--fill-0, #EF4444)" fillOpacity="0.1" height="35" rx="8" width="38" />
          <path d={svgPaths.p20833b00} fill="var(--fill-0, #EF4444)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Container15() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start justify-between relative size-full">
        <Container16 />
        <Overlay1 />
      </div>
    </div>
  );
}

function Svg1() {
  return (
    <div className="flex-[1_0_0] h-full min-w-px relative" data-name="SVG">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 166 32">
        <g id="SVG">
          <path d={svgPaths.p9a74f20} id="Vector" stroke="var(--stroke-0, #EF4444)" strokeWidth="3.2" />
        </g>
      </svg>
    </div>
  );
}

function Container17() {
  return (
    <div className="content-stretch flex h-[32px] items-end justify-center relative shrink-0 w-full" data-name="Container">
      <Svg1 />
    </div>
  );
}

function Margin1() {
  return (
    <div className="h-[56px] relative shrink-0 w-full" data-name="Margin">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[24px] relative size-full">
        <Container17 />
      </div>
    </div>
  );
}

function CriticalAlerts() {
  return (
    <div className="bg-[#1d1f27] flex-[1_0_0] min-w-px relative rounded-[8px]" data-name="Critical Alerts">
      <div aria-hidden className="absolute border border-[#434655] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="content-stretch flex flex-col items-start justify-between p-[25px] relative size-full">
        <Container15 />
        <Margin1 />
      </div>
    </div>
  );
}

function Paragraph2() {
  return (
    <div className="content-stretch flex gap-[16px] items-baseline relative shrink-0 text-[#7c3aed] w-full" data-name="Paragraph">
      <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center relative shrink-0 text-[30px]">
        <p className="leading-[30px]">84</p>
      </div>
      <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center relative shrink-0 text-[12px]">
        <p className="leading-[16px]">+18%</p>
      </div>
    </div>
  );
}

function Container19() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[8px] items-start leading-[0] not-italic relative shrink-0 whitespace-nowrap" data-name="Container">
      <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center relative shrink-0 text-[#94a3b8] text-[16px] tracking-[0.8px] uppercase">
        <p className="leading-[24px]">AI INSIGHTS</p>
      </div>
      <Paragraph2 />
    </div>
  );
}

function Overlay2() {
  return (
    <div className="h-[36px] relative shrink-0 w-[35.012px]" data-name="Overlay">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 35.0118 36">
        <g id="Overlay">
          <rect fill="var(--fill-0, #7C3AED)" fillOpacity="0.1" height="36" rx="8" width="35.0118" />
          <path d={svgPaths.p3883bc60} fill="var(--fill-0, #7C3AED)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Container18() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start justify-between relative size-full">
        <Container19 />
        <Overlay2 />
      </div>
    </div>
  );
}

function Svg2() {
  return (
    <div className="flex-[1_0_0] h-full min-w-px relative" data-name="SVG">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 166 32">
        <g clipPath="url(#clip0_2_73)" id="SVG">
          <path d={svgPaths.pdbd0c60} id="Vector" stroke="var(--stroke-0, #7C3AED)" strokeWidth="3.2" />
        </g>
        <defs>
          <clipPath id="clip0_2_73">
            <rect fill="white" height="32" width="166" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Container20() {
  return (
    <div className="content-stretch flex h-[32px] items-end justify-center relative shrink-0 w-full" data-name="Container">
      <Svg2 />
    </div>
  );
}

function Margin2() {
  return (
    <div className="h-[56px] relative shrink-0 w-full" data-name="Margin">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[24px] relative size-full">
        <Container20 />
      </div>
    </div>
  );
}

function AiInsights() {
  return (
    <div className="bg-[#1d1f27] flex-[1_0_0] min-w-px relative rounded-[8px]" data-name="AI Insights">
      <div aria-hidden className="absolute border border-[#434655] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="content-stretch flex flex-col items-start justify-between p-[25px] relative size-full">
        <Container18 />
        <Margin2 />
      </div>
    </div>
  );
}

function Paragraph3() {
  return (
    <div className="content-stretch flex gap-[16px] items-baseline pr-[46.28px] relative shrink-0" data-name="Paragraph">
      <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center relative shrink-0 text-[#f59e0b] text-[30px]">
        <p className="leading-[30px]">23</p>
      </div>
      <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center relative shrink-0 text-[#94a3b8] text-[12px]">
        <p className="leading-[16px]">-4%</p>
      </div>
    </div>
  );
}

function Container22() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[8px] items-start leading-[0] not-italic relative shrink-0 whitespace-nowrap" data-name="Container">
      <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center relative shrink-0 text-[#94a3b8] text-[16px] tracking-[0.8px] uppercase">
        <p className="leading-[24px] mb-0">REPORTS</p>
        <p className="leading-[24px]">PENDING</p>
      </div>
      <Paragraph3 />
    </div>
  );
}

function Overlay3() {
  return (
    <div className="h-[37px] relative shrink-0 w-[35px]" data-name="Overlay">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 35 37">
        <g id="Overlay">
          <rect fill="var(--fill-0, #F59E0B)" fillOpacity="0.1" height="37" rx="8" width="35" />
          <path d={svgPaths.p12991ba0} fill="var(--fill-0, #F59E0B)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Container21() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start justify-between relative size-full">
        <Container22 />
        <Overlay3 />
      </div>
    </div>
  );
}

function Svg3() {
  return (
    <div className="flex-[1_0_0] h-full min-w-px relative" data-name="SVG">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 166 32">
        <g id="SVG">
          <path d={svgPaths.p2a123e00} id="Vector" stroke="var(--stroke-0, #F59E0B)" strokeWidth="3.2" />
        </g>
      </svg>
    </div>
  );
}

function Container23() {
  return (
    <div className="content-stretch flex h-[32px] items-end justify-center relative shrink-0 w-full" data-name="Container">
      <Svg3 />
    </div>
  );
}

function Margin3() {
  return (
    <div className="h-[56px] relative shrink-0 w-full" data-name="Margin">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[24px] relative size-full">
        <Container23 />
      </div>
    </div>
  );
}

function ReportsPending() {
  return (
    <div className="bg-[#1d1f27] flex-[1_0_0] min-w-px relative rounded-[8px]" data-name="Reports Pending">
      <div aria-hidden className="absolute border border-[#434655] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="content-stretch flex flex-col items-start justify-between p-[25px] relative size-full">
        <Container21 />
        <Margin3 />
      </div>
    </div>
  );
}

function KpiRow() {
  return (
    <div className="content-stretch flex gap-[24px] items-start justify-center relative shrink-0 w-full" data-name="KPI Row">
      <ActiveInvestigations />
      <CriticalAlerts />
      <AiInsights />
      <ReportsPending />
    </div>
  );
}

function SvgDistrictBoundariesSimulation() {
  return (
    <div className="absolute inset-px" data-name="SVG - District Boundaries Simulation">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 611.33 558">
        <g id="SVG - District Boundaries Simulation">
          <path d={svgPaths.p22fdd800} id="Vector" stroke="var(--stroke-0, #8D90A0)" strokeOpacity="0.2" />
          <path d={svgPaths.p11f84f40} id="Vector_2" stroke="var(--stroke-0, #8D90A0)" strokeOpacity="0.2" />
          <path d={svgPaths.p1f7ed700} id="Vector_3" stroke="var(--stroke-0, #8D90A0)" strokeOpacity="0.2" />
        </g>
      </svg>
    </div>
  );
}

function Markers() {
  return (
    <div className="absolute content-stretch flex flex-col inset-[45.02%_50.36%_53.2%_48.01%] items-start" data-name="Markers">
      <div className="bg-[#ef4444] relative rounded-[9999px] shadow-[0px_0px_12px_0px_#ef4444] shrink-0 size-[10px]" data-name="Background+Shadow" />
    </div>
  );
}

function Container24() {
  return (
    <div className="absolute content-stretch flex flex-col inset-[51.99%_43.71%_46.58%_54.98%] items-start" data-name="Container">
      <div className="bg-[#b4c5ff] relative rounded-[9999px] shadow-[0px_0px_10px_0px_#2563eb] shrink-0 size-[8px]" data-name="Background+Shadow" />
    </div>
  );
}

function Container25() {
  return (
    <div className="absolute content-stretch flex flex-col inset-[38.04%_56.67%_60.53%_42.02%] items-start" data-name="Container">
      <div className="bg-[#b4c5ff] relative rounded-[9999px] shadow-[0px_0px_10px_0px_#2563eb] shrink-0 size-[8px]" data-name="Background+Shadow" />
    </div>
  );
}

function Container26() {
  return (
    <div className="relative shrink-0 size-[8.167px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8.16667 8.16667">
        <g id="Container">
          <path d={svgPaths.p10ad69c0} fill="var(--fill-0, white)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Button4() {
  return (
    <div className="relative shrink-0" data-name="Button">
      <div aria-hidden className="absolute border-[#434655] border-b border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center justify-center pb-[12px] pt-[9px] px-[8px] relative size-full">
        <Container26 />
      </div>
    </div>
  );
}

function Container27() {
  return (
    <div className="h-[1.167px] relative shrink-0 w-[8.167px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8.16667 1.16667">
        <g id="Container">
          <path d={svgPaths.p3ab8d800} fill="var(--fill-0, white)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Button5() {
  return (
    <div className="relative shrink-0" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center justify-center pb-[11px] pt-[9px] px-[8px] relative size-full">
        <Container27 />
      </div>
    </div>
  );
}

function OverlayBorder1() {
  return (
    <div className="bg-[rgba(40,42,50,0.9)] content-stretch flex flex-col items-start p-px relative rounded-[8px] shrink-0 w-full" data-name="Overlay+Border">
      <div aria-hidden className="absolute border border-[#434655] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <Button4 />
      <Button5 />
    </div>
  );
}

function Container28() {
  return (
    <div className="relative shrink-0 size-[12.775px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12.775 12.775">
        <g id="Container">
          <path d={svgPaths.p840e200} fill="var(--fill-0, white)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Button6() {
  return (
    <div className="bg-[rgba(40,42,50,0.9)] content-stretch flex flex-col items-center justify-center pb-[12px] pt-[10px] px-[9px] relative rounded-[8px] shrink-0" data-name="Button">
      <div aria-hidden className="absolute border border-[#434655] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <Container28 />
    </div>
  );
}

function OverlaysZoomControls() {
  return (
    <div className="absolute bottom-[25px] content-stretch flex flex-col gap-[8px] items-start right-[25px]" data-name="Overlays: Zoom & Controls">
      <OverlayBorder1 />
      <Button6 />
    </div>
  );
}

function Heading3() {
  return (
    <div className="relative shrink-0 w-full" data-name="Heading 4">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <div className="[word-break:break-word] flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[10px] tracking-[1px] uppercase w-full">
          <p className="leading-[15px]">MAP ARCHITECTURE</p>
        </div>
      </div>
    </div>
  );
}

function Container32() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[12px] text-[rgba(255,255,255,0.8)] whitespace-nowrap">
        <p className="leading-[16px]">Crime Incidents</p>
      </div>
    </div>
  );
}

function Container31() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-name="Container">
      <div className="bg-[#ef4444] relative rounded-[9999px] shrink-0 size-[8px]" data-name="Background" />
      <Container32 />
    </div>
  );
}

function Container33() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['JetBrains_Mono:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#94a3b8] text-[12px] whitespace-nowrap">
        <p className="leading-[16px]">142</p>
      </div>
    </div>
  );
}

function Container30() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-name="Container">
      <Container31 />
      <Container33 />
    </div>
  );
}

function Container36() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[12px] text-[rgba(255,255,255,0.8)] whitespace-nowrap">
        <p className="leading-[16px]">Police Units</p>
      </div>
    </div>
  );
}

function Container35() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-name="Container">
      <div className="bg-[#b4c5ff] relative rounded-[9999px] shrink-0 size-[8px]" data-name="Background" />
      <Container36 />
    </div>
  );
}

function Container37() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['JetBrains_Mono:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#94a3b8] text-[12px] whitespace-nowrap">
        <p className="leading-[16px]">28</p>
      </div>
    </div>
  );
}

function Container34() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between relative size-full">
          <Container35 />
          <Container37 />
        </div>
      </div>
    </div>
  );
}

function Container39() {
  return (
    <div className="content-stretch flex flex-col items-start pr-[26.78px] relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[10px] whitespace-nowrap">
        <p className="leading-[15px] mb-0">HEAT</p>
        <p className="leading-[15px]">INTENSITY</p>
      </div>
    </div>
  );
}

function Container38() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-between relative size-full">
        <Container39 />
        <div className="bg-gradient-to-r from-[rgba(239,68,68,0.2)] h-[4px] relative rounded-[8px] shrink-0 to-[#ef4444] w-[62.45px]" data-name="Gradient" />
      </div>
    </div>
  );
}

function HorizontalBorder() {
  return (
    <div className="content-stretch flex flex-col items-start pt-[9px] relative shrink-0 w-full" data-name="HorizontalBorder">
      <div aria-hidden className="absolute border-[#434655] border-solid border-t inset-0 pointer-events-none" />
      <Container38 />
    </div>
  );
}

function Container29() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[16px] items-start relative size-full">
        <Container30 />
        <Container34 />
        <HorizontalBorder />
      </div>
    </div>
  );
}

function MiniLegend() {
  return (
    <div className="absolute bg-[rgba(40,42,50,0.9)] bottom-[25px] content-stretch flex flex-col gap-[8px] items-start left-[25px] pb-[29px] pt-[25px] px-[25px] rounded-[8px] w-[192px]" data-name="Mini Legend">
      <div aria-hidden className="absolute border border-[#434655] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="absolute bg-[rgba(255,255,255,0)] bottom-0 left-0 rounded-[8px] shadow-[0px_25px_50px_-12px_rgba(0,0,0,0.25)] top-0 w-[192px]" data-name="Mini Legend:shadow" />
      <Heading3 />
      <Container29 />
    </div>
  );
}

function Container41() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[14px] text-white tracking-[-0.35px] whitespace-nowrap">
        <p className="leading-[20px]">KARNATAKA JURISDICTION OVERVIEW</p>
      </div>
    </div>
  );
}

function OverlayBorder2() {
  return (
    <div className="bg-[rgba(34,197,94,0.2)] content-stretch flex gap-[6px] items-center px-[9px] py-[3px] relative rounded-[8px] shrink-0" data-name="Overlay+Border">
      <div aria-hidden className="absolute border border-[rgba(34,197,94,0.4)] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="bg-[#22c55e] relative rounded-[9999px] shrink-0 size-[6px]" data-name="Background" />
      <div className="[word-break:break-word] flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#22c55e] text-[10px] whitespace-nowrap">
        <p className="leading-[15px]">LIVE</p>
      </div>
    </div>
  );
}

function Container42() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['JetBrains_Mono:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[12px] text-[rgba(255,255,255,0.6)] whitespace-nowrap">
        <p className="leading-[16px]">Sync: 14:32:05 IST</p>
      </div>
    </div>
  );
}

function Container40() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0" data-name="Container">
      <Container41 />
      <OverlayBorder2 />
      <Container42 />
    </div>
  );
}

function Container44() {
  return (
    <div className="h-[11.113px] relative shrink-0 w-[10.5px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10.5 11.1125">
        <g id="Container">
          <path d={svgPaths.p32265800} fill="var(--fill-0, white)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Button7() {
  return (
    <div className="bg-[rgba(40,42,50,0.8)] content-stretch flex flex-col items-center justify-center pb-[10px] pt-[8px] px-[7px] relative rounded-[8px] shrink-0" data-name="Button">
      <div aria-hidden className="absolute border border-[#434655] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <Container44 />
    </div>
  );
}

function Container45() {
  return (
    <div className="relative shrink-0 size-[10.5px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10.5 10.5">
        <g id="Container">
          <path d={svgPaths.p39c00280} fill="var(--fill-0, white)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Button8() {
  return (
    <div className="bg-[rgba(40,42,50,0.8)] content-stretch flex flex-col items-center justify-center pb-[10px] pt-[8px] px-[7px] relative rounded-[8px] shrink-0" data-name="Button">
      <div aria-hidden className="absolute border border-[#434655] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <Container45 />
    </div>
  );
}

function Container43() {
  return (
    <div className="content-stretch flex gap-[7.99px] items-start relative shrink-0" data-name="Container">
      <Button7 />
      <Button8 />
    </div>
  );
}

function HeaderWithStatus() {
  return (
    <div className="absolute bg-gradient-to-b content-stretch flex from-[rgba(0,0,0,0.6)] items-center justify-between left-px p-[24px] right-px to-[rgba(0,0,0,0)] top-px" data-name="Header with Status">
      <Container40 />
      <Container43 />
    </div>
  );
}

function BackgroundBorder() {
  return (
    <div className="bg-[#1d1f27] h-[560px] relative rounded-[8px] shrink-0 w-full" data-name="Background+Border">
      <div className="overflow-clip relative rounded-[inherit] size-full">
        <div className="absolute inset-px" data-name="Map Visual">
          <div aria-hidden className="absolute inset-0 pointer-events-none">
            <div className="absolute inset-0 overflow-hidden">
              <img alt="" className="absolute h-full left-[-33.75%] max-w-none top-0 w-[167.5%]" src={imgMapVisual} />
            </div>
            <div className="absolute bg-white inset-0 mix-blend-saturation" />
          </div>
        </div>
        <div className="absolute inset-px opacity-40" style={{ backgroundImage: "url(\"data:image/svg+xml;utf8,<svg viewBox='0 0 611.33 558' xmlns='http://www.w3.org/2000/svg' preserveAspectRatio='none'><rect x='0' y='0' height='100%' width='100%' fill='url(%23grad)' opacity='1'/><defs><radialGradient id='grad' gradientUnits='userSpaceOnUse' cx='0' cy='0' r='10' gradientTransform='matrix(46.085 0 0 46.085 244.53 279)'><stop stop-color='rgba(239,68,68,0.4)' offset='0'/><stop stop-color='rgba(239,68,68,0)' offset='0.25'/></radialGradient></defs></svg>\"), url(\"data:image/svg+xml;utf8,<svg viewBox='0 0 611.33 558' xmlns='http://www.w3.org/2000/svg' preserveAspectRatio='none'><rect x='0' y='0' height='100%' width='100%' fill='url(%23grad)' opacity='1'/><defs><radialGradient id='grad' gradientUnits='userSpaceOnUse' cx='0' cy='0' r='10' gradientTransform='matrix(49.662 0 0 49.662 366.8 223.2)'><stop stop-color='rgba(239,68,68,0.2)' offset='0'/><stop stop-color='rgba(239,68,68,0)' offset='0.3'/></radialGradient></defs></svg>\")" }} data-name="Heatmap Overlay Simulation" />
        <SvgDistrictBoundariesSimulation />
        <div className="-translate-x-1/2 -translate-y-1/2 absolute border-2 border-[rgba(180,197,255,0.4)] border-dashed left-[calc(50%-0.01px)] rounded-[9999px] size-[256px] top-1/2" data-name="Investigation Radius" />
        <div className="-translate-x-1/2 -translate-y-1/2 absolute bg-[rgba(180,197,255,0.05)] left-[calc(50%-0.01px)] rounded-[9999px] size-[256px] top-1/2" data-name="Overlay" />
        <Markers />
        <Container24 />
        <Container25 />
        <OverlaysZoomControls />
        <MiniLegend />
        <HeaderWithStatus />
      </div>
      <div aria-hidden className="absolute border border-[#434655] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function CrimeIntelligenceMap8Columns() {
  return (
    <div className="col-[1/span_8] content-stretch flex flex-col items-start justify-self-stretch pb-[356.5px] relative row-1 self-start shrink-0" data-name="Crime Intelligence Map (8 Columns)">
      <BackgroundBorder />
    </div>
  );
}

function Container47() {
  return (
    <div className="h-[20px] relative shrink-0 w-[19.012px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19.0118 20">
        <g id="Container">
          <path d={svgPaths.p2d6f5e80} fill="var(--fill-0, #7C3AED)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Heading2() {
  return (
    <div className="content-stretch flex flex-col items-start pr-[32.2px] relative shrink-0" data-name="Heading 3">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#7c3aed] text-[16px] tracking-[-0.4px] whitespace-nowrap">
        <p className="leading-[24px] mb-0">AI COPILOT</p>
        <p className="leading-[24px]">v4.2</p>
      </div>
    </div>
  );
}

function Container46() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[15.99px] items-center relative size-full">
        <Container47 />
        <Heading2 />
      </div>
    </div>
  );
}

function Overlay4() {
  return (
    <div className="bg-[rgba(124,58,237,0.2)] relative rounded-[8px] shrink-0" data-name="Overlay">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pl-[8px] pr-[31.09px] py-[2px] relative size-full">
        <div className="[word-break:break-word] flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#7c3aed] text-[10px] tracking-[-0.5px] uppercase whitespace-nowrap">
          <p className="leading-[15px] mb-0">HIGH</p>
          <p className="leading-[15px]">PRIORITY</p>
        </div>
      </div>
    </div>
  );
}

function OverlayHorizontalBorder() {
  return (
    <div className="bg-[rgba(124,58,237,0.1)] relative shrink-0 w-full" data-name="Overlay+HorizontalBorder">
      <div aria-hidden className="absolute border-[rgba(124,58,237,0.2)] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-between pb-[25px] pt-[24px] px-[24px] relative size-full">
          <Container46 />
          <Overlay4 />
        </div>
      </div>
    </div>
  );
}

function Container49() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col items-center size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center pl-[24.91px] relative size-full">
          <div className="[word-break:break-word] flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[10px] text-center whitespace-nowrap">
            <p className="leading-[15px]">CONFIDENCE</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function BackgroundBorder2() {
  return (
    <div className="bg-[#191b23] flex-[1_0_0] min-w-px relative rounded-[8px]" data-name="Background+Border">
      <div aria-hidden className="absolute border border-[#434655] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="content-stretch flex flex-col gap-[3.5px] items-start pb-[32.5px] pt-[17px] px-[17px] relative size-full">
        <Container49 />
        <div className="[word-break:break-word] flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#7c3aed] text-[18px] text-center whitespace-nowrap">
          <p className="leading-[28px]">94%</p>
        </div>
      </div>
    </div>
  );
}

function Container50() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center relative size-full">
        <div className="[word-break:break-word] flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[10px] text-center whitespace-nowrap">
          <p className="leading-[15px] mb-0">REL.</p>
          <p className="leading-[15px]">CASES</p>
        </div>
      </div>
    </div>
  );
}

function BackgroundBorder3() {
  return (
    <div className="bg-[#191b23] flex-[1_0_0] min-w-px relative rounded-[8px]" data-name="Background+Border">
      <div aria-hidden className="absolute border border-[#434655] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="flex flex-col items-center size-full">
        <div className="content-stretch flex flex-col gap-[3.5px] items-center p-[17px] relative size-full">
          <Container50 />
          <div className="[word-break:break-word] flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[18px] text-center text-white whitespace-nowrap">
            <p className="leading-[28px]">12</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Container51() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col items-center size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center pl-[9.86px] relative size-full">
          <div className="[word-break:break-word] flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[10px] text-center whitespace-nowrap">
            <p className="leading-[15px]">EVIDENCE</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function BackgroundBorder4() {
  return (
    <div className="bg-[#191b23] flex-[1_0_0] min-w-px relative rounded-[8px]" data-name="Background+Border">
      <div aria-hidden className="absolute border border-[#434655] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="flex flex-col items-center size-full">
        <div className="content-stretch flex flex-col gap-[3.5px] items-center pb-[32.5px] pt-[17px] px-[17px] relative size-full">
          <Container51 />
          <div className="[word-break:break-word] flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[18px] text-center text-white whitespace-nowrap">
            <p className="leading-[28px]">8</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function HighLevelMetrics() {
  return (
    <div className="content-stretch flex gap-[8px] items-start justify-center relative shrink-0 w-full" data-name="High Level Metrics">
      <BackgroundBorder2 />
      <BackgroundBorder3 />
      <BackgroundBorder4 />
    </div>
  );
}

function Heading4() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full" data-name="Heading 4">
      <div className="bg-[#7c3aed] h-[12px] relative rounded-[9999px] shrink-0 w-[4px]" data-name="Background" />
      <div className="[word-break:break-word] flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[12px] tracking-[0.6px] uppercase whitespace-nowrap">
        <p className="leading-[16px]">KEY FINDINGS</p>
      </div>
    </div>
  );
}

function Container53() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <div className="[word-break:break-word] flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#f8fafc] text-[14px] w-full">
          <p className="leading-[19.25px] mb-0">Spike in transit vehicle thefts</p>
          <p className="leading-[19.25px] mb-0">identified in Hubballi Dist</p>
          <p className="leading-[19.25px]">(02:00-05:00 IST).</p>
        </div>
      </div>
    </div>
  );
}

function BackgroundBorder5() {
  return (
    <div className="bg-[#282a32] relative rounded-[8px] shrink-0 w-full" data-name="Background+Border">
      <div aria-hidden className="absolute border-[#7c3aed] border-b border-l-4 border-r border-solid border-t inset-0 pointer-events-none rounded-[8px]" />
      <div className="content-stretch flex flex-col items-start pl-[20px] pr-[17px] py-[17px] relative size-full">
        <Container53 />
      </div>
    </div>
  );
}

function Container54() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <div className="[word-break:break-word] flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#f8fafc] text-[14px] w-full">
          <p className="leading-[19.25px] mb-0">Nexus established with</p>
          <p className="leading-[19.25px] mb-0">interstate scrap processing</p>
          <p className="leading-[19.25px]">units in Kolhapur region.</p>
        </div>
      </div>
    </div>
  );
}

function BackgroundBorder6() {
  return (
    <div className="bg-[#282a32] relative rounded-[8px] shrink-0 w-full" data-name="Background+Border">
      <div aria-hidden className="absolute border border-[#434655] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="content-stretch flex flex-col items-start p-[17px] relative size-full">
        <Container54 />
      </div>
    </div>
  );
}

function Container52() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-name="Container">
      <BackgroundBorder5 />
      <BackgroundBorder6 />
    </div>
  );
}

function KeyFindings() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full" data-name="Key Findings">
      <Heading4 />
      <Container52 />
    </div>
  );
}

function Heading5() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full" data-name="Heading 4">
      <div className="bg-[#7c3aed] h-[12px] relative rounded-[9999px] shrink-0 w-[4px]" data-name="Background" />
      <div className="[word-break:break-word] flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[12px] tracking-[0.6px] uppercase whitespace-nowrap">
        <p className="leading-[16px]">EVIDENCE LOG</p>
      </div>
    </div>
  );
}

function Container56() {
  return (
    <div className="h-[12px] relative shrink-0 w-[13.333px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.3333 12">
        <g id="Container">
          <path d={svgPaths.p3594c080} fill="var(--fill-0, #94A3B8)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Container58() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#f8fafc] text-[12px] whitespace-nowrap">
        <p className="leading-[16px]">ANPR MATCH #214</p>
      </div>
    </div>
  );
}

function Container59() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[10px] whitespace-nowrap">
        <p className="leading-[15px]">Hubballi North Gate • 03:12 AM</p>
      </div>
    </div>
  );
}

function Container57() {
  return (
    <div className="relative shrink-0 w-[148.44px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Container58 />
        <Container59 />
      </div>
    </div>
  );
}

function BackgroundBorder7() {
  return (
    <div className="bg-[#191b23] relative rounded-[8px] shrink-0 w-full" data-name="Background+Border">
      <div aria-hidden className="absolute border border-[#434655] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[16px] items-center p-[17px] relative size-full">
          <Container56 />
          <Container57 />
        </div>
      </div>
    </div>
  );
}

function Container60() {
  return (
    <div className="relative shrink-0 size-[12px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
        <g id="Container">
          <path d={svgPaths.p36de400} fill="var(--fill-0, #94A3B8)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Container62() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#f8fafc] text-[12px] whitespace-nowrap">
        <p className="leading-[16px]">BEHAVIORAL ANOMALY</p>
      </div>
    </div>
  );
}

function Container63() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[10px] whitespace-nowrap">
        <p className="leading-[15px]">Unregistered GPS ping • NH-48 Exit</p>
      </div>
    </div>
  );
}

function Container61() {
  return (
    <div className="relative shrink-0 w-[171.09px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Container62 />
        <Container63 />
      </div>
    </div>
  );
}

function BackgroundBorder8() {
  return (
    <div className="bg-[#191b23] relative rounded-[8px] shrink-0 w-full" data-name="Background+Border">
      <div aria-hidden className="absolute border border-[#434655] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[16px] items-center p-[17px] relative size-full">
          <Container60 />
          <Container61 />
        </div>
      </div>
    </div>
  );
}

function Container55() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-name="Container">
      <BackgroundBorder7 />
      <BackgroundBorder8 />
    </div>
  );
}

function EvidenceSection() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full" data-name="Evidence Section">
      <Heading5 />
      <Container55 />
    </div>
  );
}

function Container64() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <div className="[word-break:break-word] flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#7c3aed] text-[10px] uppercase w-full">
          <p className="leading-[15px]">AI EXPLAINABILITY</p>
        </div>
      </div>
    </div>
  );
}

function Container65() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <div className="[word-break:break-word] flex flex-col font-['Inter:Italic',sans-serif] font-normal italic justify-center leading-[0] relative shrink-0 text-[#cbd5e1] text-[12px] w-full">
          <p className="leading-[15px] mb-0">Pattern correlation based on FIR-</p>
          <p className="leading-[15px] mb-0">{`102 & FIR-109 datasets. Temporal`}</p>
          <p className="leading-[15px] mb-0">clusters show 92% similarity to</p>
          <p className="leading-[15px]">{`2023 'Night Crawler' case profile.`}</p>
        </div>
      </div>
    </div>
  );
}

function Explainability() {
  return (
    <div className="bg-[rgba(124,58,237,0.05)] relative rounded-[8px] shrink-0 w-full" data-name="Explainability">
      <div aria-hidden className="absolute border border-[rgba(124,58,237,0.2)] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="content-stretch flex flex-col gap-[4px] items-start p-[17px] relative size-full">
        <Container64 />
        <Container65 />
      </div>
    </div>
  );
}

function Container48() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="overflow-auto rounded-[inherit] size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[24px] items-start p-[24px] relative size-full">
          <HighLevelMetrics />
          <KeyFindings />
          <EvidenceSection />
          <Explainability />
        </div>
      </div>
    </div>
  );
}

function Container66() {
  return (
    <div className="h-[11.708px] relative shrink-0 w-[11.694px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11.6939 11.7078">
        <g id="Container">
          <path d={svgPaths.p17f78f00} fill="var(--fill-0, white)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Button9() {
  return (
    <div className="bg-[#7c3aed] flex-[1_0_0] min-w-px relative rounded-[8px]" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[8px] items-center justify-center pb-[13px] pt-[12.5px] relative size-full">
        <Container66 />
        <div className="[word-break:break-word] flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[14px] text-center text-white whitespace-nowrap">
          <p className="leading-[20px]">DEPLOY INTEL</p>
        </div>
      </div>
    </div>
  );
}

function Container67() {
  return (
    <div className="h-[4px] relative shrink-0 w-[16px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 4">
        <g id="Container">
          <path d={svgPaths.p3a256b80} fill="var(--fill-0, #94A3B8)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Button10() {
  return (
    <div className="relative rounded-[8px] shrink-0 w-[48px]" data-name="Button">
      <div aria-hidden className="absolute border border-[#434655] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center px-px py-[11px] relative size-full">
        <Container67 />
      </div>
    </div>
  );
}

function BackgroundHorizontalBorder() {
  return (
    <div className="bg-[#282a32] relative shrink-0 w-full" data-name="Background+HorizontalBorder">
      <div aria-hidden className="absolute border-[#434655] border-solid border-t inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[16px] items-start pb-[24px] pt-[25px] px-[24px] relative size-full">
        <Button9 />
        <Button10 />
      </div>
    </div>
  );
}

function BackgroundBorder1() {
  return (
    <div className="bg-[#1d1f27] relative rounded-[8px] shrink-0 w-full" data-name="Background+Border">
      <div className="content-stretch flex flex-col items-start overflow-clip p-px relative rounded-[inherit] size-full">
        <OverlayHorizontalBorder />
        <Container48 />
        <BackgroundHorizontalBorder />
      </div>
      <div aria-hidden className="absolute border border-[#434655] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function AiInvestigationCopilot4Columns() {
  return (
    <div className="col-[9/span_4] content-stretch flex flex-col items-start justify-center justify-self-stretch relative row-1 self-start shrink-0" data-name="AI Investigation Copilot (4 Columns)">
      <BackgroundBorder1 />
    </div>
  );
}

function PrimaryDashboardGrid() {
  return (
    <div className="gap-x-[32px] gap-y-[32px] grid grid-cols-[repeat(12,minmax(0,1fr))] grid-rows-[_916.50px] relative shrink-0 w-full" data-name="Primary Dashboard Grid">
      <CrimeIntelligenceMap8Columns />
      <AiInvestigationCopilot4Columns />
    </div>
  );
}

function Heading6() {
  return (
    <div className="content-stretch flex flex-col items-start pr-[55.76px] relative shrink-0" data-name="Heading 3">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[16px] tracking-[1.6px] uppercase whitespace-nowrap">
        <p className="leading-[24px] mb-0">HIGH PRIORITY</p>
        <p className="leading-[24px]">CASES</p>
      </div>
    </div>
  );
}

function Container69() {
  return (
    <div className="relative shrink-0 size-[9.333px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9.33333 9.33333">
        <g id="Container">
          <path d={svgPaths.pce77c00} fill="var(--fill-0, #94A3B8)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Container68() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-name="Container">
      <Heading6 />
      <Container69 />
    </div>
  );
}

function Cell() {
  return (
    <div className="content-stretch flex flex-col items-start px-[24px] py-[10px] relative shrink-0 w-[106.31px]" data-name="Cell">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[10px] uppercase whitespace-nowrap">
        <p className="leading-[15px] mb-0">FIR</p>
        <p className="leading-[15px]">REFERENCE</p>
      </div>
    </div>
  );
}

function Cell1() {
  return (
    <div className="content-stretch flex flex-col items-start pb-[18.5px] pt-[17px] px-[24px] relative shrink-0 w-[105.77px]" data-name="Cell">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[10px] uppercase whitespace-nowrap">
        <p className="leading-[15px]">STATUS</p>
      </div>
    </div>
  );
}

function Row() {
  return (
    <div className="relative shrink-0 w-full" data-name="Row">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start justify-center relative size-full">
        <Cell />
        <Cell1 />
      </div>
    </div>
  );
}

function Header() {
  return (
    <div className="bg-[#282a32] content-stretch flex flex-col items-start mb-[-1px] pb-px relative shrink-0 w-full" data-name="Header">
      <div aria-hidden className="absolute border-[#434655] border-b border-solid inset-0 pointer-events-none" />
      <Row />
    </div>
  );
}

function Container70() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[10px] w-full">
        <p className="leading-[15px] mb-0">Reported 2h</p>
        <p className="leading-[15px]">ago</p>
      </div>
    </div>
  );
}

function Data() {
  return (
    <div className="content-stretch flex flex-col gap-[3px] items-start pb-[14.5px] pt-[17.5px] px-[24px] relative shrink-0 w-[106.31px]" data-name="Data">
      <div className="[word-break:break-word] flex flex-col font-['JetBrains_Mono:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#b4c5ff] text-[14px] whitespace-nowrap">
        <p className="leading-[20px]">KA-</p>
      </div>
      <div className="[word-break:break-word] flex flex-col font-['JetBrains_Mono:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#b4c5ff] text-[14px] whitespace-nowrap">
        <p className="leading-[20px]">2026-</p>
      </div>
      <div className="[word-break:break-word] flex flex-col font-['JetBrains_Mono:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#b4c5ff] text-[14px] whitespace-nowrap">
        <p className="leading-[20px]">00124</p>
      </div>
      <Container70 />
    </div>
  );
}

function Overlay5() {
  return (
    <div className="bg-[rgba(239,68,68,0.1)] content-stretch flex items-start px-[8px] py-[0.5px] relative rounded-[8px] shrink-0" data-name="Overlay">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#ef4444] text-[10px] uppercase whitespace-nowrap">
        <p className="leading-[15px]">URGENT</p>
      </div>
    </div>
  );
}

function Data1() {
  return (
    <div className="content-stretch flex flex-col items-start pb-[56.5px] pt-[60.5px] px-[24px] relative shrink-0 w-[105.77px]" data-name="Data">
      <Overlay5 />
    </div>
  );
}

function Row1() {
  return (
    <div className="content-stretch flex items-start justify-center mb-[-1px] relative shrink-0 w-full" data-name="Row">
      <Data />
      <Data1 />
    </div>
  );
}

function Container71() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[10px] w-full">
        <p className="leading-[15px] mb-0">Under</p>
        <p className="leading-[15px]">Review</p>
      </div>
    </div>
  );
}

function Data2() {
  return (
    <div className="relative shrink-0 w-[106.31px]" data-name="Data">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[3px] items-start pb-[14.5px] pt-[17.5px] px-[24px] relative size-full">
        <div className="[word-break:break-word] flex flex-col font-['JetBrains_Mono:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#b4c5ff] text-[14px] whitespace-nowrap">
          <p className="leading-[20px]">KA-</p>
        </div>
        <div className="[word-break:break-word] flex flex-col font-['JetBrains_Mono:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#b4c5ff] text-[14px] whitespace-nowrap">
          <p className="leading-[20px]">2026-</p>
        </div>
        <div className="[word-break:break-word] flex flex-col font-['JetBrains_Mono:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#b4c5ff] text-[14px] whitespace-nowrap">
          <p className="leading-[20px]">00121</p>
        </div>
        <Container71 />
      </div>
    </div>
  );
}

function Overlay6() {
  return (
    <div className="bg-[rgba(245,158,11,0.1)] content-stretch flex items-start px-[8px] py-[0.5px] relative rounded-[8px] shrink-0" data-name="Overlay">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#f59e0b] text-[10px] uppercase whitespace-nowrap">
        <p className="leading-[15px]">ACTIVE</p>
      </div>
    </div>
  );
}

function Data3() {
  return (
    <div className="relative shrink-0 w-[105.77px]" data-name="Data">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pb-[56.5px] pt-[60.5px] px-[24px] relative size-full">
        <Overlay6 />
      </div>
    </div>
  );
}

function Row2() {
  return (
    <div className="content-stretch flex items-start justify-center mb-[-1px] pt-px relative shrink-0 w-full" data-name="Row">
      <div aria-hidden className="absolute border-[rgba(67,70,85,0.3)] border-solid border-t inset-0 pointer-events-none" />
      <Data2 />
      <Data3 />
    </div>
  );
}

function Container72() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[10px] w-full">
        <p className="leading-[15px] mb-0">Archived</p>
        <p className="leading-[15px]">Case</p>
      </div>
    </div>
  );
}

function Data4() {
  return (
    <div className="relative shrink-0 w-[106.31px]" data-name="Data">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[3px] items-start pb-[14px] pt-[17.5px] px-[24px] relative size-full">
        <div className="[word-break:break-word] flex flex-col font-['JetBrains_Mono:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#b4c5ff] text-[14px] whitespace-nowrap">
          <p className="leading-[20px]">KA-</p>
        </div>
        <div className="[word-break:break-word] flex flex-col font-['JetBrains_Mono:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#b4c5ff] text-[14px] whitespace-nowrap">
          <p className="leading-[20px]">2026-</p>
        </div>
        <div className="[word-break:break-word] flex flex-col font-['JetBrains_Mono:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#b4c5ff] text-[14px] whitespace-nowrap">
          <p className="leading-[20px]">00098</p>
        </div>
        <Container72 />
      </div>
    </div>
  );
}

function Overlay7() {
  return (
    <div className="bg-[rgba(34,197,94,0.1)] content-stretch flex items-start px-[8px] py-[0.5px] relative rounded-[8px] shrink-0" data-name="Overlay">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#22c55e] text-[10px] uppercase whitespace-nowrap">
        <p className="leading-[15px]">SOLVED</p>
      </div>
    </div>
  );
}

function Data5() {
  return (
    <div className="relative shrink-0 w-[105.77px]" data-name="Data">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pb-[56px] pt-[60.5px] px-[24px] relative size-full">
        <Overlay7 />
      </div>
    </div>
  );
}

function Row3() {
  return (
    <div className="content-stretch flex items-start justify-center pt-px relative shrink-0 w-full" data-name="Row">
      <div aria-hidden className="absolute border-[rgba(67,70,85,0.3)] border-solid border-t inset-0 pointer-events-none" />
      <Data4 />
      <Data5 />
    </div>
  );
}

function Body() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Body">
      <Row1 />
      <Row2 />
      <Row3 />
    </div>
  );
}

function Table() {
  return (
    <div className="relative shrink-0 w-[212.08px]" data-name="Table">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Header />
        <Body />
      </div>
    </div>
  );
}

function BackgroundBorder9() {
  return (
    <div className="bg-[#1d1f27] relative rounded-[8px] shrink-0 w-[211px]" data-name="Background+Border">
      <div className="content-stretch flex flex-col items-start overflow-clip p-px relative rounded-[inherit] size-full">
        <Table />
      </div>
      <div aria-hidden className="absolute border border-[#434655] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function RecentCases3Columns() {
  return (
    <div className="col-[1/span_3] content-stretch flex flex-col gap-[24px] items-start justify-self-stretch relative row-1 self-start shrink-0" data-name="Recent Cases (3 Columns)">
      <Container68 />
      <BackgroundBorder9 />
    </div>
  );
}

function Heading7() {
  return (
    <div className="content-stretch flex flex-col items-start pr-[58.73px] relative shrink-0" data-name="Heading 3">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[16px] tracking-[1.6px] uppercase whitespace-nowrap">
        <p className="leading-[24px] mb-0">CRIME</p>
        <p className="leading-[24px]">VOLUME</p>
      </div>
    </div>
  );
}

function Container74() {
  return (
    <div className="content-stretch flex flex-col items-start pr-[34.7px] relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[10px] whitespace-nowrap">
        <p className="leading-[15px] mb-0">30 DAY</p>
        <p className="leading-[15px]">METRIC</p>
      </div>
    </div>
  );
}

function Container73() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-name="Container">
      <Heading7 />
      <Container74 />
    </div>
  );
}

function SvgAreaChartPlaceholder() {
  return (
    <div className="flex-[1_0_0] min-h-px relative w-full z-[2]" data-name="SVG - Area Chart Placeholder">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 160 94">
        <g clipPath="url(#clip0_2_40)" id="SVG - Area Chart Placeholder">
          <g id="Vector">
            <path d={svgPaths.p68b4940} fill="var(--fill-0, #B4C5FF)" fillOpacity="0.1" />
            <path d={svgPaths.p68b4940} stroke="var(--stroke-0, #B4C5FF)" strokeWidth="3.48" />
          </g>
          <path d={svgPaths.p262d7300} id="Vector_2" stroke="var(--stroke-0, #B4C5FF)" strokeWidth="3.48" />
        </g>
        <defs>
          <clipPath id="clip0_2_40">
            <rect fill="white" height="94" width="160" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Container76() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[10px] uppercase whitespace-nowrap">
        <p className="leading-[15px]">TOTAL INDEX</p>
      </div>
    </div>
  );
}

function Container75() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[2.5px] items-start pb-[1.5px] relative size-full">
        <Container76 />
        <div className="[word-break:break-word] flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[14px] text-white whitespace-nowrap">
          <p className="leading-[20px]">4,281 Events</p>
        </div>
      </div>
    </div>
  );
}

function Container78() {
  return (
    <div className="content-stretch flex flex-col items-end relative shrink-0 w-full" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[10px] text-right uppercase whitespace-nowrap">
        <p className="leading-[15px]">TREND</p>
      </div>
    </div>
  );
}

function Container77() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[2.5px] items-start pb-[1.5px] relative size-full">
        <Container78 />
        <div className="[word-break:break-word] flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#22c55e] text-[14px] text-right whitespace-nowrap">
          <p className="leading-[20px]">-2.4%</p>
        </div>
      </div>
    </div>
  );
}

function HorizontalBorder1() {
  return (
    <div className="relative shrink-0 w-full" data-name="HorizontalBorder">
      <div aria-hidden className="absolute border-[rgba(67,70,85,0.3)] border-solid border-t inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between pt-[9px] relative size-full">
          <Container75 />
          <Container77 />
        </div>
      </div>
    </div>
  );
}

function Margin4() {
  return (
    <div className="relative shrink-0 w-full z-[1]" data-name="Margin">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[24px] relative size-full">
        <HorizontalBorder1 />
      </div>
    </div>
  );
}

function BackgroundBorder10() {
  return (
    <div className="bg-[#1d1f27] h-[216px] relative rounded-[8px] shrink-0 w-full" data-name="Background+Border">
      <div aria-hidden className="absolute border border-[#434655] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="flex flex-col justify-end size-full">
        <div className="content-stretch flex flex-col isolate items-start justify-end p-[25px] relative size-full">
          <SvgAreaChartPlaceholder />
          <Margin4 />
        </div>
      </div>
    </div>
  );
}

function CrimeVolumeTrend3Columns() {
  return (
    <div className="col-[4/span_3] content-stretch flex flex-col gap-[24px] items-start justify-self-stretch pb-[235px] relative row-1 self-start shrink-0" data-name="Crime Volume Trend (3 Columns)">
      <Container73 />
      <BackgroundBorder10 />
    </div>
  );
}

function Heading8() {
  return (
    <div className="content-stretch flex flex-col items-start pr-[71.47px] relative shrink-0" data-name="Heading 3">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[16px] tracking-[1.6px] uppercase whitespace-nowrap">
        <p className="leading-[24px] mb-0">TACTICAL</p>
        <p className="leading-[24px]">ALERTS</p>
      </div>
    </div>
  );
}

function Background1() {
  return (
    <div className="bg-[#ef4444] content-stretch flex flex-col items-start pl-[6px] pr-[17.78px] py-[2px] relative rounded-[8px] shrink-0" data-name="Background">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[10px] text-white whitespace-nowrap">
        <p className="leading-[15px] mb-0">12</p>
        <p className="leading-[15px]">LIVE</p>
      </div>
    </div>
  );
}

function Container79() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-name="Container">
      <Heading8 />
      <Background1 />
    </div>
  );
}

function Container81() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-h-px relative" data-name="Container">
      <div className="h-[14.15px] relative shrink-0 w-[20px]" data-name="Icon">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 14.15">
          <path d={svgPaths.p793b600} fill="var(--fill-0, #EF4444)" id="Icon" />
        </svg>
      </div>
    </div>
  );
}

function Margin5() {
  return (
    <div className="relative self-stretch shrink-0" data-name="Margin">
      <div className="flex flex-col justify-center size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start justify-center pt-[2px] relative size-full">
          <Container81 />
        </div>
      </div>
    </div>
  );
}

function Container83() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#f8fafc] text-[14px] whitespace-nowrap">
        <p className="leading-[20px] mb-0">Stolen Vehicle</p>
        <p className="leading-[20px]">Match</p>
      </div>
    </div>
  );
}

function Container84() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['JetBrains_Mono:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#94a3b8] text-[10px] whitespace-nowrap">
        <p className="leading-[15px] mb-0">KA-01-EF-2311 •</p>
        <p className="leading-[15px]">Hubballi NH-48</p>
      </div>
    </div>
  );
}

function Container85() {
  return (
    <div className="content-stretch flex flex-col items-start pt-[2px] relative shrink-0 w-full" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#ef4444] text-[10px] uppercase whitespace-nowrap">
        <p className="leading-[15px]">IMMEDIATE INTERCEPT</p>
      </div>
    </div>
  );
}

function Container82() {
  return (
    <div className="relative self-stretch shrink-0 w-[115.63px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[2px] items-start relative size-full">
        <Container83 />
        <Container84 />
        <Container85 />
      </div>
    </div>
  );
}

function BackgroundBorder11() {
  return (
    <div className="bg-[#1d1f27] h-[125px] relative rounded-[8px] shrink-0 w-full" data-name="Background+Border">
      <div aria-hidden className="absolute border-[#434655] border-b border-l-4 border-r border-solid border-t inset-0 pointer-events-none rounded-[8px]" />
      <div className="content-stretch flex gap-[16px] items-start pl-[20px] pr-[17px] py-[17px] relative size-full">
        <Margin5 />
        <Container82 />
      </div>
    </div>
  );
}

function Container86() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-h-px relative" data-name="Container">
      <div className="h-[20px] relative shrink-0 w-[16px]" data-name="Icon">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 20">
          <path d={svgPaths.p2bdb86e0} fill="var(--fill-0, #F59E0B)" id="Icon" />
        </svg>
      </div>
    </div>
  );
}

function Margin6() {
  return (
    <div className="relative self-stretch shrink-0" data-name="Margin">
      <div className="flex flex-col justify-center size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start justify-center pt-[2px] relative size-full">
          <Container86 />
        </div>
      </div>
    </div>
  );
}

function Container88() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#f8fafc] text-[14px] whitespace-nowrap">
        <p className="leading-[20px] mb-0">ANPR Blacklist</p>
        <p className="leading-[20px]">Ping</p>
      </div>
    </div>
  );
}

function Container89() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['JetBrains_Mono:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#94a3b8] text-[10px] whitespace-nowrap">
        <p className="leading-[15px] mb-0">MH-12-KL-9008 •</p>
        <p className="leading-[15px]">Checkpoint 04</p>
      </div>
    </div>
  );
}

function Container90() {
  return (
    <div className="content-stretch flex flex-col items-start pt-[2px] relative shrink-0 w-full" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#f59e0b] text-[10px] uppercase whitespace-nowrap">
        <p className="leading-[15px]">SURVEILLANCE ONLY</p>
      </div>
    </div>
  );
}

function Container87() {
  return (
    <div className="relative self-stretch shrink-0 w-[106.25px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[2px] items-start relative size-full">
        <Container88 />
        <Container89 />
        <Container90 />
      </div>
    </div>
  );
}

function BackgroundBorder12() {
  return (
    <div className="bg-[#1d1f27] h-[125px] relative rounded-[8px] shrink-0 w-full" data-name="Background+Border">
      <div aria-hidden className="absolute border-[#434655] border-b border-l-4 border-r border-solid border-t inset-0 pointer-events-none rounded-[8px]" />
      <div className="content-stretch flex gap-[16px] items-start pl-[20px] pr-[17px] py-[17px] relative size-full">
        <Margin6 />
        <Container87 />
      </div>
    </div>
  );
}

function Container80() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full" data-name="Container">
      <BackgroundBorder11 />
      <BackgroundBorder12 />
    </div>
  );
}

function ActiveAlerts3Columns() {
  return (
    <div className="col-[7/span_3] content-stretch flex flex-col gap-[24px] items-start justify-self-stretch pb-[185px] relative row-1 self-start shrink-0" data-name="Active Alerts (3 Columns)">
      <Container79 />
      <Container80 />
    </div>
  );
}

function Heading9() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Heading 3">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[16px] tracking-[1.6px] uppercase w-full">
        <p className="leading-[24px]">COMMAND LOG</p>
      </div>
    </div>
  );
}

function Container94() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['JetBrains_Mono:Medium',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#94a3b8] text-[11px] tracking-[-0.55px] w-full">
        <p className="leading-[16.5px]">14:20:12 IST</p>
      </div>
    </div>
  );
}

function Container95() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#f8fafc] text-[12px] w-full">
        <p className="leading-[19.5px] mb-0">Intelligence Brief KA-2026-00124</p>
        <p className="leading-[19.5px]">updated by Insp. Vikram Singh</p>
      </div>
    </div>
  );
}

function Container93() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-full" data-name="Container">
      <Container94 />
      <Container95 />
    </div>
  );
}

function Background2() {
  return (
    <div className="absolute bg-[#b4c5ff] content-stretch flex flex-col items-start left-[-20px] rounded-[9999px] size-[8px] top-[6px]" data-name="Background">
      <div className="bg-[rgba(255,255,255,0)] relative rounded-[9999px] shadow-[0px_0px_0px_4px_#11131b] shrink-0 size-[8px]" data-name="Overlay+Shadow" />
    </div>
  );
}

function Container92() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <Container93 />
      <Background2 />
    </div>
  );
}

function Container98() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['JetBrains_Mono:Medium',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#94a3b8] text-[11px] tracking-[-0.55px] w-full">
        <p className="leading-[16.5px]">13:45:00 IST</p>
      </div>
    </div>
  );
}

function Container99() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#f8fafc] text-[12px] w-full">
        <p className="leading-[19.5px] mb-0">AI Core identified cross-border</p>
        <p className="leading-[19.5px] mb-0">nexus with Cluster #902</p>
        <p className="leading-[19.5px]">(Maharashtra)</p>
      </div>
    </div>
  );
}

function Container97() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-full" data-name="Container">
      <Container98 />
      <Container99 />
    </div>
  );
}

function Background3() {
  return (
    <div className="absolute bg-[#7c3aed] content-stretch flex flex-col items-start left-[-20px] rounded-[9999px] size-[8px] top-[6px]" data-name="Background">
      <div className="bg-[rgba(255,255,255,0)] relative rounded-[9999px] shadow-[0px_0px_0px_4px_#11131b] shrink-0 size-[8px]" data-name="Overlay+Shadow" />
    </div>
  );
}

function Container96() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <Container97 />
      <Background3 />
    </div>
  );
}

function Container102() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['JetBrains_Mono:Medium',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#94a3b8] text-[11px] tracking-[-0.55px] w-full">
        <p className="leading-[16.5px]">12:10:45 IST</p>
      </div>
    </div>
  );
}

function Container103() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#f8fafc] text-[12px] w-full">
        <p className="leading-[19.5px] mb-0">Daily Summary Report transmitted</p>
        <p className="leading-[19.5px]">to SP Office Hubballi</p>
      </div>
    </div>
  );
}

function Container101() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-full" data-name="Container">
      <Container102 />
      <Container103 />
    </div>
  );
}

function Overlay8() {
  return (
    <div className="absolute bg-[rgba(148,163,184,0.5)] content-stretch flex flex-col items-start left-[-20px] rounded-[9999px] size-[8px] top-[6px]" data-name="Overlay">
      <div className="bg-[rgba(255,255,255,0)] relative rounded-[9999px] shadow-[0px_0px_0px_4px_#11131b] shrink-0 size-[8px]" data-name="Overlay+Shadow" />
    </div>
  );
}

function Container100() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <Container101 />
      <Overlay8 />
    </div>
  );
}

function Container91() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="content-stretch flex flex-col gap-[32px] items-start pl-[16px] relative size-full">
        <div className="absolute bg-[rgba(67,70,85,0.5)] bottom-[8px] left-0 top-[8px] w-px" data-name="Vertical Divider" />
        <Container92 />
        <Container96 />
        <Container100 />
      </div>
    </div>
  );
}

function ActivityTimeline3Columns() {
  return (
    <div className="col-[10/span_3] content-stretch flex flex-col gap-[24px] items-start justify-self-stretch pb-[213px] relative row-1 self-start shrink-0" data-name="Activity Timeline (3 Columns)">
      <Heading9 />
      <Container91 />
    </div>
  );
}

function BottomModulesGrid() {
  return (
    <div className="gap-x-[32px] gap-y-[32px] grid grid-cols-[repeat(12,minmax(0,1fr))] grid-rows-[_523px] pb-[64px] relative shrink-0 w-full" data-name="Bottom Modules Grid">
      <RecentCases3Columns />
      <CrimeVolumeTrend3Columns />
      <ActiveAlerts3Columns />
      <ActivityTimeline3Columns />
    </div>
  );
}

function PageContent() {
  return (
    <div className="max-w-[1600px] relative shrink-0 w-full z-[1]" data-name="Page Content">
      <div className="content-stretch flex flex-col gap-[32px] items-start max-w-[inherit] p-[32px] relative size-full">
        <PageHeader />
        <KpiRow />
        <PrimaryDashboardGrid />
        <BottomModulesGrid />
      </div>
    </div>
  );
}

function MainContentArea() {
  return (
    <div className="content-stretch flex flex-col isolate items-start min-h-[1994px] relative shrink-0 w-full" data-name="Main Content Area">
      <HeaderTopNavBarComponent />
      <PageContent />
    </div>
  );
}

function Heading() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Heading 1">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#f8fafc] text-[24px] tracking-[-0.6px] w-full">
        <p className="leading-[32px]">SentinelAI</p>
      </div>
    </div>
  );
}

function Container105() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[12px] tracking-[1.2px] uppercase w-full">
        <p className="leading-[16px]">OPERATIONAL COMMAND</p>
      </div>
    </div>
  );
}

function Container104() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[4px] items-start px-[24px] py-[32px] relative size-full">
        <Heading />
        <Container105 />
      </div>
    </div>
  );
}

function Container106() {
  return (
    <div className="relative shrink-0 size-[18px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
        <g id="Container">
          <path d={svgPaths.p20793584} fill="var(--fill-0, #B4C5FF)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Container107() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <div className="[word-break:break-word] flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#b4c5ff] text-[16px] whitespace-nowrap">
          <p className="leading-[24px]">Dashboard</p>
        </div>
      </div>
    </div>
  );
}

function Link() {
  return (
    <div className="bg-[rgba(180,197,255,0.08)] relative shrink-0 w-full" data-name="Link">
      <div aria-hidden className="absolute border-[#b4c5ff] border-r-3 border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[16px] items-center pl-[24px] pr-[27px] py-[12px] relative size-full">
          <Container106 />
          <Container107 />
        </div>
      </div>
    </div>
  );
}

function Container108() {
  return (
    <div className="h-[20px] relative shrink-0 w-[19.012px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19.0118 20">
        <g id="Container">
          <path d={svgPaths.p1f8cb380} fill="var(--fill-0, #C3C6D7)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Container109() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#c3c6d7] text-[16px] whitespace-nowrap">
        <p className="leading-[24px]">AI Intelligence</p>
      </div>
    </div>
  );
}

function Link1() {
  return (
    <div className="relative shrink-0 w-full" data-name="Link">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[16px] items-center px-[24px] py-[12px] relative size-full">
          <Container108 />
          <Container109 />
        </div>
      </div>
    </div>
  );
}

function Container110() {
  return (
    <div className="h-[21px] relative shrink-0 w-[22px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 22 21">
        <g id="Container">
          <path d={svgPaths.p350d0100} fill="var(--fill-0, #C3C6D7)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Container111() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#c3c6d7] text-[16px] whitespace-nowrap">
        <p className="leading-[24px]">Case Management</p>
      </div>
    </div>
  );
}

function Link2() {
  return (
    <div className="relative shrink-0 w-full" data-name="Link">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[16px] items-center px-[24px] py-[12px] relative size-full">
          <Container110 />
          <Container111 />
        </div>
      </div>
    </div>
  );
}

function Container112() {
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

function Container113() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#c3c6d7] text-[16px] whitespace-nowrap">
        <p className="leading-[24px]">Crime Geometry</p>
      </div>
    </div>
  );
}

function Link3() {
  return (
    <div className="relative shrink-0 w-full" data-name="Link">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[16px] items-center px-[24px] py-[12px] relative size-full">
          <Container112 />
          <Container113 />
        </div>
      </div>
    </div>
  );
}

function Container114() {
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

function Container115() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#c3c6d7] text-[16px] whitespace-nowrap">
        <p className="leading-[24px]">Nexus Analysis</p>
      </div>
    </div>
  );
}

function Link4() {
  return (
    <div className="relative shrink-0 w-full" data-name="Link">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[16px] items-center px-[24px] py-[12px] relative size-full">
          <Container114 />
          <Container115 />
        </div>
      </div>
    </div>
  );
}

function Container116() {
  return (
    <div className="relative shrink-0 size-[18px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
        <g id="Container">
          <path d={svgPaths.p30837e80} fill="var(--fill-0, #C3C6D7)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Container117() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#c3c6d7] text-[16px] whitespace-nowrap">
        <p className="leading-[24px]">Live Monitoring</p>
      </div>
    </div>
  );
}

function Link5() {
  return (
    <div className="relative shrink-0 w-full" data-name="Link">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[16px] items-center px-[24px] py-[12px] relative size-full">
          <Container116 />
          <Container117 />
        </div>
      </div>
    </div>
  );
}

function Container118() {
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

function Container119() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#c3c6d7] text-[16px] whitespace-nowrap">
        <p className="leading-[24px]">Archives</p>
      </div>
    </div>
  );
}

function Link6() {
  return (
    <div className="relative shrink-0 w-full" data-name="Link">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[16px] items-center px-[24px] py-[12px] relative size-full">
          <Container118 />
          <Container119 />
        </div>
      </div>
    </div>
  );
}

function Nav() {
  return (
    <div className="flex-[1_0_0] min-h-px relative w-full" data-name="Nav">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[4px] items-start px-[16px] relative size-full">
        <Link />
        <Link1 />
        <Link2 />
        <Link3 />
        <Link4 />
        <Link5 />
        <Link6 />
      </div>
    </div>
  );
}

function Background4() {
  return (
    <div className="bg-[#2563eb] content-stretch flex h-[40px] items-center justify-center pb-[12.5px] pt-[11.5px] relative rounded-[8px] shrink-0 w-[35.81px]" data-name="Background">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[12px] text-center text-white whitespace-nowrap">
        <p className="leading-[16px]">VS</p>
      </div>
    </div>
  );
}

function Container122() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#f8fafc] text-[16px] whitespace-nowrap">
        <p className="leading-[24px] mb-0">Insp. Vikram</p>
        <p className="leading-[24px]">Singh</p>
      </div>
    </div>
  );
}

function Container123() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[12px] whitespace-nowrap">
        <p className="leading-[16px]">Badge #9421 • CMD</p>
      </div>
    </div>
  );
}

function Container121() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[116.44px]" data-name="Container">
      <Container122 />
      <Container123 />
    </div>
  );
}

function Container120() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-row items-center size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[16px] items-center px-[24px] relative size-full">
          <Background4 />
          <Container121 />
        </div>
      </div>
    </div>
  );
}

function Container124() {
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

function Container125() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#c3c6d7] text-[14px] whitespace-nowrap">
        <p className="leading-[20px]">System Configuration</p>
      </div>
    </div>
  );
}

function Link7() {
  return (
    <div className="relative shrink-0 w-full" data-name="Link">
      <div className="flex flex-row items-center size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[16px] items-center px-[24px] py-[8px] relative size-full">
          <Container124 />
          <Container125 />
        </div>
      </div>
    </div>
  );
}

function HorizontalBorder2() {
  return (
    <div className="relative shrink-0 w-full" data-name="HorizontalBorder">
      <div aria-hidden className="absolute border-[#434655] border-solid border-t inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[24px] items-start pb-[24px] pt-[25px] px-[24px] relative size-full">
        <Container120 />
        <Link7 />
      </div>
    </div>
  );
}

function AsideSideNavBarComponent() {
  return (
    <div className="absolute bg-[#0c0e16] content-stretch flex flex-col h-[1994px] items-start justify-between left-0 pr-px top-0 w-[280px]" data-name="Aside - SideNavBar Component">
      <div aria-hidden className="absolute border-[#434655] border-r border-solid inset-0 pointer-events-none" />
      <Container104 />
      <Nav />
      <HorizontalBorder2 />
    </div>
  );
}

export default function SentinelAiCommandCenterRefined() {
  return (
    <div className="content-stretch flex flex-col items-start pl-[280px] relative size-full" style={{ backgroundImage: "linear-gradient(90deg, rgb(12, 14, 22) 0%, rgb(12, 14, 22) 100%), linear-gradient(90deg, rgb(255, 255, 255) 0%, rgb(255, 255, 255) 100%)" }} data-name="SentinelAI - Command Center (Refined)">
      <MainContentArea />
      <AsideSideNavBarComponent />
    </div>
  );
}