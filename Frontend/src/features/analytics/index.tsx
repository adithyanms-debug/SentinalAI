import svgPaths from "@/assets/icons/generated/svg-y3lzqrwxnf";
import imgUser from "@/assets/images/analytics-user-avatar.png";

function Heading() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Heading 1">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#f8fafc] text-[36px] tracking-[-0.9px] w-full">
        <p className="leading-[44px]">Crime Analytics</p>
      </div>
    </div>
  );
}

function Container1() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[16px] w-full">
        <p className="leading-[24px]">Strategic crime intelligence, forecasting, operational performance, and executive decision support.</p>
      </div>
    </div>
  );
}

function Container() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start max-w-[896px] relative shrink-0 w-[896px]" data-name="Container">
      <Heading />
      <Container1 />
    </div>
  );
}

function Container3() {
  return (
    <div className="relative shrink-0 size-[12px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
        <g id="Container">
          <path d={svgPaths.p38806900} fill="var(--fill-0, #E1E2ED)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Button() {
  return (
    <div className="bg-[#1e293b] content-stretch flex gap-[8px] h-[40px] items-center justify-center pb-[10.5px] pt-[9.5px] px-[17px] relative rounded-[8px] shrink-0" data-name="Button">
      <div aria-hidden className="absolute border border-[#434655] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <Container3 />
      <div className="[word-break:break-word] flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#e1e2ed] text-[14px] text-center whitespace-nowrap">
        <p className="leading-[20px]">Export Analytics</p>
      </div>
    </div>
  );
}

function Container4() {
  return (
    <div className="h-[15px] relative shrink-0 w-[12px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 15">
        <g id="Container">
          <path d={svgPaths.p292bd880} fill="var(--fill-0, #EEEFFF)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Button1() {
  return (
    <div className="bg-[#2563eb] content-stretch flex gap-[8px] h-[40px] items-center justify-center pb-[10.5px] pt-[9.5px] px-[16px] relative rounded-[8px] shrink-0" data-name="Button">
      <Container4 />
      <div className="[word-break:break-word] flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#eeefff] text-[14px] text-center whitespace-nowrap">
        <p className="leading-[20px]">Generate Executive Report</p>
      </div>
    </div>
  );
}

function Container5() {
  return (
    <div className="h-[16.5px] relative shrink-0 w-[15.75px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15.75 16.5">
        <g id="Container">
          <path d={svgPaths.pcf98780} fill="var(--fill-0, #E1E2ED)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Button2() {
  return (
    <div className="bg-[#1e293b] content-stretch flex gap-[8px] h-[40px] items-center justify-center pb-[10.5px] pt-[9.5px] px-[17px] relative rounded-[8px] shrink-0" data-name="Button">
      <div aria-hidden className="absolute border border-[#434655] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <Container5 />
      <div className="[word-break:break-word] flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#e1e2ed] text-[14px] text-center whitespace-nowrap">
        <p className="leading-[20px]">Schedule Report</p>
      </div>
    </div>
  );
}

function Container2() {
  return (
    <div className="content-stretch flex gap-[16px] items-start relative shrink-0 w-full" data-name="Container">
      <Button />
      <Button1 />
      <Button2 />
    </div>
  );
}

function PageHeader() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[32px] items-start left-[32px] right-[32px] top-[32px]" data-name="Page Header">
      <Container />
      <Container2 />
    </div>
  );
}

function Container7() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[14px] tracking-[0.7px] uppercase whitespace-nowrap">
        <p className="leading-[20px]">DISTRICT</p>
      </div>
    </div>
  );
}

function Image() {
  return (
    <div className="relative shrink-0 size-[21px]" data-name="image">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 21 21">
        <g id="image">
          <path d="M6.3 8.4L10.5 12.6L14.7 8.4" id="Vector" stroke="var(--stroke-0, #6B7280)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.575" />
        </g>
      </svg>
    </div>
  );
}

function ImageClip() {
  return (
    <div className="absolute content-stretch flex flex-col inset-0 items-start justify-center overflow-clip pl-[115px] pr-[8px] py-[7.5px]" data-name="image clip">
      <Image />
    </div>
  );
}

function Container8() {
  return (
    <div className="content-stretch flex flex-col items-start pr-[37.52px] relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#f8fafc] text-[14px] whitespace-nowrap">
        <p className="leading-[20px]">All Districts</p>
      </div>
    </div>
  );
}

function Options() {
  return (
    <div className="bg-[#282a32] content-stretch flex flex-col h-[36px] items-start justify-center px-[16px] py-[4px] relative rounded-[8px] shrink-0" data-name="Options">
      <ImageClip />
      <Container8 />
    </div>
  );
}

function Container6() {
  return (
    <div className="-translate-y-1/2 absolute content-stretch flex gap-[8px] items-center left-[16px] top-[calc(50%-38px)]" data-name="Container">
      <Container7 />
      <Options />
    </div>
  );
}

function Container10() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[14px] tracking-[0.7px] uppercase whitespace-nowrap">
        <p className="leading-[20px]">CATEGORY</p>
      </div>
    </div>
  );
}

function Image1() {
  return (
    <div className="relative shrink-0 size-[21px]" data-name="image">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 21 21">
        <g id="image">
          <path d="M6.3 8.4L10.5 12.6L14.7 8.4" id="Vector" stroke="var(--stroke-0, #6B7280)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.575" />
        </g>
      </svg>
    </div>
  );
}

function ImageClip1() {
  return (
    <div className="absolute content-stretch flex flex-col inset-0 items-start justify-center overflow-clip pl-[100px] pr-[8px] py-[7.5px]" data-name="image clip">
      <Image1 />
    </div>
  );
}

function Container11() {
  return (
    <div className="content-stretch flex flex-col items-start pr-[29.78px] relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#f8fafc] text-[14px] whitespace-nowrap">
        <p className="leading-[20px]">All Crimes</p>
      </div>
    </div>
  );
}

function Options1() {
  return (
    <div className="bg-[#282a32] content-stretch flex flex-col h-[36px] items-start justify-center px-[16px] py-[4px] relative rounded-[8px] shrink-0" data-name="Options">
      <ImageClip1 />
      <Container11 />
    </div>
  );
}

function Container9() {
  return (
    <div className="-translate-y-1/2 absolute content-stretch flex gap-[8px] items-center left-[278.88px] top-[calc(50%-38px)]" data-name="Container">
      <Container10 />
      <Options1 />
    </div>
  );
}

function Container13() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[14px] tracking-[0.7px] uppercase whitespace-nowrap">
        <p className="leading-[20px]">RANGE</p>
      </div>
    </div>
  );
}

function Container14() {
  return (
    <div className="h-[15px] relative shrink-0 w-[13.5px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.5 15">
        <g id="Container">
          <path d={svgPaths.p3b95cda0} fill="var(--fill-0, #94A3B8)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Container15() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#f8fafc] text-[14px] whitespace-nowrap">
        <p className="leading-[20px]">Last 30 Days</p>
      </div>
    </div>
  );
}

function Background() {
  return (
    <div className="bg-[#282a32] content-stretch flex gap-[8px] h-[36px] items-center px-[16px] relative rounded-[8px] shrink-0" data-name="Background">
      <Container14 />
      <Container15 />
    </div>
  );
}

function Container12() {
  return (
    <div className="-translate-y-1/2 absolute content-stretch flex gap-[8px] items-center left-[538.83px] top-[calc(50%-38px)]" data-name="Container">
      <Container13 />
      <Background />
    </div>
  );
}

function Container17() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[14px] tracking-[0.7px] uppercase whitespace-nowrap">
        <p className="leading-[20px]">GRANULARITY</p>
      </div>
    </div>
  );
}

function Button3() {
  return (
    <div className="bg-[#32343d] relative rounded-[6px] shrink-0" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center justify-center px-[16px] py-[2px] relative size-full">
        <div className="[word-break:break-word] flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#b4c5ff] text-[12px] text-center whitespace-nowrap">
          <p className="leading-[16px]">MONTHLY</p>
        </div>
      </div>
    </div>
  );
}

function Button4() {
  return (
    <div className="relative rounded-[6px] shrink-0" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center justify-center px-[16px] py-[2px] relative size-full">
        <div className="[word-break:break-word] flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[12px] text-center whitespace-nowrap">
          <p className="leading-[16px]">DAILY</p>
        </div>
      </div>
    </div>
  );
}

function BackgroundBorder() {
  return (
    <div className="bg-[#0c0e16] content-stretch flex h-[36px] items-center p-[5px] relative rounded-[8px] shrink-0" data-name="Background+Border">
      <div aria-hidden className="absolute border border-[#434655] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <Button3 />
      <Button4 />
    </div>
  );
}

function Container16() {
  return (
    <div className="-translate-y-1/2 absolute content-stretch flex gap-[8px] items-center left-[16px] top-[calc(50%+38px)]" data-name="Container">
      <Container17 />
      <BackgroundBorder />
    </div>
  );
}

function Container19() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <div className="[word-break:break-word] flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#22c55e] text-[10px] tracking-[1px] uppercase whitespace-nowrap">
          <p className="leading-[20px]">SYSTEM LIVE</p>
        </div>
      </div>
    </div>
  );
}

function OverlayBorder() {
  return (
    <div className="bg-[rgba(34,197,94,0.1)] content-stretch flex gap-[4px] items-center px-[17px] py-[5px] relative rounded-[9999px] shrink-0" data-name="Overlay+Border">
      <div aria-hidden className="absolute border border-[rgba(34,197,94,0.2)] border-solid inset-0 pointer-events-none rounded-[9999px]" />
      <div className="bg-[#22c55e] relative rounded-[9999px] shrink-0 size-[6px]" data-name="Background" />
      <Container19 />
    </div>
  );
}

function Container20() {
  return (
    <div className="content-stretch flex flex-col items-start opacity-60 relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['JetBrains_Mono:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#94a3b8] text-[11px] whitespace-nowrap">
        <p className="leading-[20px]">SYNCED: 2M AGO</p>
      </div>
    </div>
  );
}

function Container18() {
  return (
    <div className="content-stretch flex gap-[23.99px] items-center relative shrink-0" data-name="Container">
      <OverlayBorder />
      <Container20 />
    </div>
  );
}

function Margin() {
  return (
    <div className="absolute content-stretch flex flex-col items-end min-w-[238.1699981689453px] pl-[336.5px] right-[16px] top-[95px] w-[574.67px]" data-name="Margin">
      <Container18 />
    </div>
  );
}

function FilterBar() {
  return (
    <div className="absolute backdrop-blur-[6px] bg-[rgba(15,23,42,0.4)] border border-[rgba(67,70,85,0.3)] border-solid h-[146px] left-[32px] right-[32px] rounded-[16px] shadow-[0px_4px_20px_0px_rgba(0,0,0,0.2)] top-[220px]" data-name="Filter Bar">
      <Container6 />
      <Container9 />
      <Container12 />
      <Container16 />
      <Margin />
    </div>
  );
}

function Container22() {
  return (
    <div className="content-stretch flex flex-col items-start pr-[21.28px] relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[10px] tracking-[1px] uppercase whitespace-nowrap">
        <p className="leading-[20px] mb-0">TOTAL</p>
        <p className="leading-[20px]">CRIMES</p>
      </div>
    </div>
  );
}

function Container21() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start justify-between relative size-full">
        <Container22 />
        <div className="relative shrink-0 size-[13.333px]" data-name="Icon">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.3333 13.3333">
            <path d={svgPaths.p9e36100} fill="var(--fill-0, #94A3B8)" id="Icon" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Container25() {
  return (
    <div className="relative shrink-0 size-[8px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8 8">
        <g id="Container">
          <path d={svgPaths.p36cde60} fill="var(--fill-0, #EF4444)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Container24() {
  return (
    <div className="absolute content-stretch flex items-center left-[108.81px] top-[4px]" data-name="Container">
      <Container25 />
      <div className="[word-break:break-word] flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#ef4444] text-[11px] whitespace-nowrap">
        <p className="leading-[20px]">3.2%</p>
      </div>
    </div>
  );
}

function Container23() {
  return (
    <div className="h-[24px] relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <div className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-['JetBrains_Mono:Medium',sans-serif] font-bold justify-center leading-[0] left-0 text-[#f8fafc] text-[28px] top-[10px] whitespace-nowrap">
          <p className="leading-[20px]">14,281</p>
        </div>
        <Container24 />
      </div>
    </div>
  );
}

function OverlayBorderShadowOverlayBlur() {
  return (
    <div className="backdrop-blur-[6px] bg-[rgba(15,23,42,0.4)] flex-[1_0_0] h-[128px] min-w-px relative rounded-[16px]" data-name="Overlay+Border+Shadow+OverlayBlur">
      <div aria-hidden className="absolute border border-[rgba(67,70,85,0.2)] border-solid inset-0 pointer-events-none rounded-[16px] shadow-[0px_4px_20px_0px_rgba(0,0,0,0.2)]" />
      <div className="content-stretch flex flex-col items-start justify-between p-[25px] relative size-full">
        <Container21 />
        <Container23 />
      </div>
    </div>
  );
}

function Container27() {
  return (
    <div className="content-stretch flex flex-col items-start pr-[20.09px] relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[10px] tracking-[1px] uppercase whitespace-nowrap">
        <p className="leading-[20px] mb-0">SOLVED</p>
        <p className="leading-[20px]">CASES</p>
      </div>
    </div>
  );
}

function Container26() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start justify-between relative size-full">
        <Container27 />
        <div className="h-[13.333px] relative shrink-0 w-[16.729px]" data-name="Icon">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.7292 13.3333">
            <path d={svgPaths.p3889be80} fill="var(--fill-0, #22C55E)" id="Icon" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Container30() {
  return (
    <div className="mr-[-0.01px] relative shrink-0 size-[8px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8 8">
        <g id="Container">
          <path d={svgPaths.p36cde60} fill="var(--fill-0, #22C55E)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Container29() {
  return (
    <div className="absolute content-stretch flex items-center left-[58.41px] top-[4px]" data-name="Container">
      <Container30 />
      <div className="[word-break:break-word] flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#22c55e] text-[11px] whitespace-nowrap">
        <p className="leading-[20px]">1.4%</p>
      </div>
    </div>
  );
}

function Container28() {
  return (
    <div className="h-[24px] relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <div className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-['JetBrains_Mono:Medium',sans-serif] font-bold justify-center leading-[0] left-0 text-[#22c55e] text-[28px] top-[10px] whitespace-nowrap">
          <p className="leading-[20px]">82%</p>
        </div>
        <Container29 />
      </div>
    </div>
  );
}

function OverlayBorderShadowOverlayBlur1() {
  return (
    <div className="backdrop-blur-[6px] bg-[rgba(15,23,42,0.4)] flex-[1_0_0] h-[128px] min-w-px relative rounded-[16px]" data-name="Overlay+Border+Shadow+OverlayBlur">
      <div aria-hidden className="absolute border-[rgba(67,70,85,0.2)] border-b-2 border-l border-r border-solid border-t inset-0 pointer-events-none rounded-[16px] shadow-[0px_4px_20px_0px_rgba(0,0,0,0.2)]" />
      <div className="content-stretch flex flex-col items-start justify-between pb-[26px] pt-[25px] px-[25px] relative size-full">
        <Container26 />
        <Container28 />
      </div>
    </div>
  );
}

function Container32() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-0 top-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[10px] tracking-[1px] uppercase whitespace-nowrap">
        <p className="leading-[20px] mb-0">ACTIVE</p>
        <p className="leading-[20px]">INVESTIGATIONS</p>
      </div>
    </div>
  );
}

function Container31() {
  return (
    <div className="h-[40px] relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Container32 />
        <div className="absolute left-[101.55px] size-[15px] top-[2.5px]" data-name="Icon">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15 15">
            <path d={svgPaths.p3613d020} fill="var(--fill-0, #94A3B8)" id="Icon" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Paragraph() {
  return (
    <div className="h-[26px] relative shrink-0 w-full" data-name="Paragraph">
      <div className="[word-break:break-word] bg-clip-padding border-0 border-[transparent] border-solid font-bold leading-[0] relative size-full whitespace-nowrap">
        <div className="-translate-y-1/2 absolute flex flex-col font-['JetBrains_Mono:Medium',sans-serif] justify-center left-0 text-[#f8fafc] text-[28px] top-[10px]">
          <p className="leading-[20px]">1,248</p>
        </div>
        <div className="-translate-y-1/2 absolute flex flex-col font-['Inter:Bold',sans-serif] justify-center left-[92.02px] not-italic opacity-50 text-[#94a3b8] text-[10px] top-[16px] tracking-[-0.5px] uppercase">
          <p className="leading-[20px]">LIVE</p>
        </div>
      </div>
    </div>
  );
}

function OverlayBorderShadowOverlayBlur2() {
  return (
    <div className="backdrop-blur-[6px] bg-[rgba(15,23,42,0.4)] flex-[1_0_0] h-[128px] min-w-px relative rounded-[16px]" data-name="Overlay+Border+Shadow+OverlayBlur">
      <div aria-hidden className="absolute border border-[rgba(67,70,85,0.2)] border-solid inset-0 pointer-events-none rounded-[16px] shadow-[0px_4px_20px_0px_rgba(0,0,0,0.2)]" />
      <div className="content-stretch flex flex-col items-start justify-between p-[25px] relative size-full">
        <Container31 />
        <Paragraph />
      </div>
    </div>
  );
}

function Container34() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-0 top-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[10px] tracking-[1px] uppercase whitespace-nowrap">
        <p className="leading-[20px] mb-0">CONVICTION</p>
        <p className="leading-[20px]">RATE</p>
      </div>
    </div>
  );
}

function Container33() {
  return (
    <div className="h-[40px] relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Container34 />
        <div className="absolute h-[15.833px] left-[78.55px] top-[1.67px] w-[15px]" data-name="Icon">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15 15.8333">
            <path d={svgPaths.p1060bc80} fill="var(--fill-0, #F59E0B)" id="Icon" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Container37() {
  return (
    <div className="mr-[-0.01px] relative shrink-0 size-[8px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8 8">
        <g id="Container">
          <path d={svgPaths.p25217600} fill="var(--fill-0, #F59E0B)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Container36() {
  return (
    <div className="absolute content-stretch flex items-center left-[58.41px] top-[4px]" data-name="Container">
      <Container37 />
      <div className="[word-break:break-word] flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#f59e0b] text-[11px] whitespace-nowrap">
        <p className="leading-[20px]">0.5%</p>
      </div>
    </div>
  );
}

function Container35() {
  return (
    <div className="h-[24px] relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <div className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-['JetBrains_Mono:Medium',sans-serif] font-bold justify-center leading-[0] left-0 text-[#f8fafc] text-[28px] top-[10px] whitespace-nowrap">
          <p className="leading-[20px]">74%</p>
        </div>
        <Container36 />
      </div>
    </div>
  );
}

function OverlayBorderShadowOverlayBlur3() {
  return (
    <div className="backdrop-blur-[6px] bg-[rgba(15,23,42,0.4)] flex-[1_0_0] h-[128px] min-w-px relative rounded-[16px]" data-name="Overlay+Border+Shadow+OverlayBlur">
      <div aria-hidden className="absolute border-[rgba(67,70,85,0.2)] border-b-2 border-l border-r border-solid border-t inset-0 pointer-events-none rounded-[16px] shadow-[0px_4px_20px_0px_rgba(0,0,0,0.2)]" />
      <div className="content-stretch flex flex-col items-start justify-between pb-[26px] pt-[25px] px-[25px] relative size-full">
        <Container33 />
        <Container35 />
      </div>
    </div>
  );
}

function Container39() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-0 top-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[10px] tracking-[1px] uppercase whitespace-nowrap">
        <p className="leading-[20px] mb-0">AVG.</p>
        <p className="leading-[20px]">RESOLUTION</p>
      </div>
    </div>
  );
}

function Container38() {
  return (
    <div className="h-[40px] relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Container39 />
        <div className="absolute h-[17.5px] left-[77.17px] top-[0.83px] w-[15px]" data-name="Icon">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15 17.5">
            <path d={svgPaths.p2b55fb40} fill="var(--fill-0, #94A3B8)" id="Icon" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Paragraph1() {
  return (
    <div className="[word-break:break-word] absolute content-stretch flex flex-col gap-[5.5px] items-start leading-[0] left-0 pr-[32.37px] top-0 whitespace-nowrap" data-name="Paragraph">
      <div className="flex flex-col font-['JetBrains_Mono:Medium',sans-serif] font-bold justify-center relative shrink-0 text-[#f8fafc] text-[28px]">
        <p className="leading-[20px]">12</p>
      </div>
      <div className="flex flex-col font-['JetBrains_Mono:Regular',sans-serif] font-normal justify-center relative shrink-0 text-[#94a3b8] text-[14px]">
        <p className="leading-[20px]">Days</p>
      </div>
    </div>
  );
}

function Container42() {
  return (
    <div className="h-[6px] relative shrink-0 w-[10px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10 6">
        <g id="Container">
          <path d={svgPaths.p1c766e00} fill="var(--fill-0, #22C55E)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Container41() {
  return (
    <div className="absolute content-stretch flex items-center left-[73.98px] top-[8px]" data-name="Container">
      <Container42 />
    </div>
  );
}

function Container40() {
  return (
    <div className="h-[45px] relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Paragraph1 />
        <Container41 />
      </div>
    </div>
  );
}

function OverlayBorderShadowOverlayBlur4() {
  return (
    <div className="backdrop-blur-[6px] bg-[rgba(15,23,42,0.4)] flex-[1_0_0] h-[128px] min-w-px relative rounded-[16px]" data-name="Overlay+Border+Shadow+OverlayBlur">
      <div aria-hidden className="absolute border border-[rgba(67,70,85,0.2)] border-solid inset-0 pointer-events-none rounded-[16px] shadow-[0px_4px_20px_0px_rgba(0,0,0,0.2)]" />
      <div className="content-stretch flex flex-col items-start justify-between pb-[18px] pt-[25px] px-[25px] relative size-full">
        <Container38 />
        <Container40 />
      </div>
    </div>
  );
}

function Container44() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-0 top-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#7c3aed] text-[10px] tracking-[1px] uppercase whitespace-nowrap">
        <p className="leading-[20px] mb-0">AI</p>
        <p className="leading-[20px]">PREDICTION</p>
      </div>
    </div>
  );
}

function Container43() {
  return (
    <div className="h-[40px] relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Container44 />
        <div className="absolute left-[72.17px] size-[18.333px] top-[0.83px]" data-name="Icon">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18.3333 18.3333">
            <path d={svgPaths.p3ca8ed80} fill="var(--fill-0, #7C3AED)" id="Icon" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Container45() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-baseline relative size-full">
        <div className="[word-break:break-word] flex flex-col font-['JetBrains_Mono:Medium',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#7c3aed] text-[28px] whitespace-nowrap">
          <p className="leading-[20px]">94.2%</p>
        </div>
      </div>
    </div>
  );
}

function OverlayBorderOverlayBlur() {
  return (
    <div className="backdrop-blur-[6px] bg-[rgba(124,58,237,0.1)] flex-[1_0_0] h-[128px] min-w-px relative rounded-[16px]" data-name="Overlay+Border+OverlayBlur">
      <div aria-hidden className="absolute border border-[rgba(124,58,237,0.3)] border-solid inset-0 pointer-events-none rounded-[16px]" />
      <div className="content-stretch flex flex-col items-start justify-between p-[25px] relative size-full">
        <div className="absolute bg-[rgba(255,255,255,0)] h-[128px] left-0 right-0 rounded-[16px] shadow-[0px_0px_20px_-5px_rgba(124,58,237,0.3)] top-0" data-name="Overlay+Shadow" />
        <Container43 />
        <Container45 />
      </div>
    </div>
  );
}

function KpiGrid() {
  return (
    <div className="absolute content-stretch flex gap-[24px] items-start justify-center left-[32px] right-[32px] top-[398px]" data-name="KPI Grid">
      <OverlayBorderShadowOverlayBlur />
      <OverlayBorderShadowOverlayBlur1 />
      <OverlayBorderShadowOverlayBlur2 />
      <OverlayBorderShadowOverlayBlur3 />
      <OverlayBorderShadowOverlayBlur4 />
      <OverlayBorderOverlayBlur />
    </div>
  );
}

function Heading2() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Heading 3">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#f8fafc] text-[20px] tracking-[-0.5px] whitespace-nowrap">
        <p className="leading-[20px]">{`Crime Volume & Forecasting`}</p>
      </div>
    </div>
  );
}

function Container48() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[12px] whitespace-nowrap">
        <p className="leading-[16px] mb-0">Comparative historical vs. projected trend</p>
        <p className="leading-[16px]">analysis</p>
      </div>
    </div>
  );
}

function Container47() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[254.48px]" data-name="Container">
      <Heading2 />
      <Container48 />
    </div>
  );
}

function Container50() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#e1e2ed] text-[12px] uppercase whitespace-nowrap">
        <p className="leading-[16px]">HISTORICAL</p>
      </div>
    </div>
  );
}

function Container49() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[8px] items-center relative size-full">
        <div className="bg-[#b4c5ff] relative rounded-[9999px] shrink-0 size-[12px]" data-name="Background" />
        <Container50 />
      </div>
    </div>
  );
}

function Container52() {
  return (
    <div className="content-stretch flex flex-col items-start pr-[14.47px] relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#7c3aed] text-[12px] uppercase whitespace-nowrap">
        <p className="leading-[16px] mb-0">AI</p>
        <p className="leading-[16px]">FORECAST</p>
      </div>
    </div>
  );
}

function Container51() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[8px] items-center relative size-full">
        <div className="h-[2px] relative shrink-0 w-[15.86px]" data-name="Horizontal Divider">
          <div aria-hidden className="absolute border-[#7c3aed] border-dashed border-t-2 inset-0 pointer-events-none" />
        </div>
        <Container52 />
      </div>
    </div>
  );
}

function BackgroundBorder1() {
  return (
    <div className="bg-[#282a32] content-stretch flex gap-[24px] items-center px-[17px] py-[5px] relative rounded-[12px] shrink-0" data-name="Background+Border">
      <div aria-hidden className="absolute border border-[rgba(67,70,85,0.3)] border-solid inset-0 pointer-events-none rounded-[12px]" />
      <Container49 />
      <div className="bg-[#434655] h-[16px] relative shrink-0 w-[0.98px]" data-name="Vertical Divider" />
      <Container51 />
    </div>
  );
}

function Container46() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-between relative size-full">
        <Container47 />
        <BackgroundBorder1 />
      </div>
    </div>
  );
}

function Container55() {
  return (
    <div className="relative self-stretch shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pr-[8px] relative size-full">
        <div className="[word-break:break-word] flex flex-col font-['JetBrains_Mono:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#94a3b8] text-[10px] whitespace-nowrap">
          <p className="leading-[20px]">15k</p>
        </div>
      </div>
    </div>
  );
}

function HorizontalBorder() {
  return (
    <div className="content-stretch flex h-[21px] items-start justify-end pt-px relative shrink-0 w-full" data-name="HorizontalBorder">
      <div aria-hidden className="absolute border-[#434655] border-solid border-t inset-0 pointer-events-none" />
      <Container55 />
    </div>
  );
}

function Container56() {
  return (
    <div className="relative self-stretch shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pr-[8px] relative size-full">
        <div className="[word-break:break-word] flex flex-col font-['JetBrains_Mono:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#94a3b8] text-[10px] whitespace-nowrap">
          <p className="leading-[20px]">10k</p>
        </div>
      </div>
    </div>
  );
}

function HorizontalBorder1() {
  return (
    <div className="content-stretch flex h-[21px] items-start justify-end pt-px relative shrink-0 w-full" data-name="HorizontalBorder">
      <div aria-hidden className="absolute border-[#434655] border-solid border-t inset-0 pointer-events-none" />
      <Container56 />
    </div>
  );
}

function Container57() {
  return (
    <div className="relative self-stretch shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pr-[8px] relative size-full">
        <div className="[word-break:break-word] flex flex-col font-['JetBrains_Mono:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#94a3b8] text-[10px] whitespace-nowrap">
          <p className="leading-[20px]">5k</p>
        </div>
      </div>
    </div>
  );
}

function HorizontalBorder2() {
  return (
    <div className="content-stretch flex h-[21px] items-start justify-end pt-px relative shrink-0 w-full" data-name="HorizontalBorder">
      <div aria-hidden className="absolute border-[#434655] border-solid border-t inset-0 pointer-events-none" />
      <Container57 />
    </div>
  );
}

function Container58() {
  return (
    <div className="relative self-stretch shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pr-[8px] relative size-full">
        <div className="[word-break:break-word] flex flex-col font-['JetBrains_Mono:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#94a3b8] text-[10px] whitespace-nowrap">
          <p className="leading-[20px]">0</p>
        </div>
      </div>
    </div>
  );
}

function HorizontalBorder3() {
  return (
    <div className="content-stretch flex h-[21px] items-start justify-end pt-px relative shrink-0 w-full" data-name="HorizontalBorder">
      <div aria-hidden className="absolute border-[#434655] border-solid border-t inset-0 pointer-events-none" />
      <Container58 />
    </div>
  );
}

function Container54() {
  return (
    <div className="absolute content-stretch flex flex-col inset-0 items-start justify-between opacity-20 py-[8px]" data-name="Container">
      <HorizontalBorder />
      <HorizontalBorder1 />
      <HorizontalBorder2 />
      <HorizontalBorder3 />
    </div>
  );
}

function Container60() {
  return (
    <div className="content-stretch flex flex-col items-start relative self-stretch shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['JetBrains_Mono:Medium',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#94a3b8] text-[11px] whitespace-nowrap">
        <p className="leading-[20px]">JAN</p>
      </div>
    </div>
  );
}

function Container61() {
  return (
    <div className="content-stretch flex flex-col items-start relative self-stretch shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['JetBrains_Mono:Medium',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#94a3b8] text-[11px] whitespace-nowrap">
        <p className="leading-[20px]">FEB</p>
      </div>
    </div>
  );
}

function Container62() {
  return (
    <div className="content-stretch flex flex-col items-start relative self-stretch shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['JetBrains_Mono:Medium',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#94a3b8] text-[11px] whitespace-nowrap">
        <p className="leading-[20px]">MAR</p>
      </div>
    </div>
  );
}

function Container63() {
  return (
    <div className="content-stretch flex flex-col items-start relative self-stretch shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['JetBrains_Mono:Medium',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#94a3b8] text-[11px] whitespace-nowrap">
        <p className="leading-[20px]">APR</p>
      </div>
    </div>
  );
}

function Container64() {
  return (
    <div className="content-stretch flex flex-col items-start relative self-stretch shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['JetBrains_Mono:Medium',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#94a3b8] text-[11px] whitespace-nowrap">
        <p className="leading-[20px]">MAY</p>
      </div>
    </div>
  );
}

function Container65() {
  return (
    <div className="content-stretch flex flex-col items-start relative self-stretch shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['JetBrains_Mono:Medium',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#94a3b8] text-[11px] whitespace-nowrap">
        <p className="leading-[20px]">JUN</p>
      </div>
    </div>
  );
}

function Container66() {
  return (
    <div className="content-stretch flex flex-col items-start relative self-stretch shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['JetBrains_Mono:Medium',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#7c3aed] text-[11px] whitespace-nowrap">
        <p className="leading-[20px]">JUL (P)</p>
      </div>
    </div>
  );
}

function Container67() {
  return (
    <div className="content-stretch flex flex-col items-start relative self-stretch shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['JetBrains_Mono:Medium',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#7c3aed] text-[11px] whitespace-nowrap">
        <p className="leading-[20px]">AUG (P)</p>
      </div>
    </div>
  );
}

function Container59() {
  return (
    <div className="absolute bottom-[-20px] content-stretch flex h-[20px] items-start justify-between left-0 px-[8px] right-0" data-name="Container">
      <Container60 />
      <Container61 />
      <Container62 />
      <Container63 />
      <Container64 />
      <Container65 />
      <Container66 />
      <Container67 />
    </div>
  );
}

function Svg() {
  return (
    <div className="flex-[1_0_0] min-h-px relative w-full" data-name="SVG">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 563.333 320">
        <g clipPath="url(#clip0_2_541)" id="SVG">
          <path d={svgPaths.p2c0e9800} id="Vector" stroke="var(--stroke-0, #B4C5FF)" strokeLinecap="round" strokeWidth="4.07499" />
          <path d={svgPaths.p22e971c0} id="Vector_2" stroke="var(--stroke-0, #7C3AED)" strokeDasharray="10.19 6.11" strokeLinecap="round" strokeWidth="4.07499" />
          <path d={svgPaths.p3c9c0e00} fill="var(--fill-0, #B4C5FF)" id="Vector_3" />
          <g id="Vector_4">
            <path d={svgPaths.p34f5800} fill="var(--fill-0, #7C3AED)" />
            <path d={svgPaths.p34f5800} stroke="var(--stroke-0, white)" strokeWidth="2.0375" />
          </g>
        </g>
        <defs>
          <clipPath id="clip0_2_541">
            <rect fill="white" height="320" width="563.333" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Container53() {
  return (
    <div className="h-[320px] relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start justify-center relative size-full">
        <Container54 />
        <Container59 />
        <Svg />
      </div>
    </div>
  );
}

function OverlayBorderShadowOverlayBlur5() {
  return (
    <div className="backdrop-blur-[6px] bg-[rgba(15,23,42,0.4)] relative rounded-[16px] shrink-0 w-full" data-name="Overlay+Border+Shadow+OverlayBlur">
      <div aria-hidden className="absolute border border-[rgba(255,255,255,0.06)] border-solid inset-0 pointer-events-none rounded-[16px] shadow-[0px_4px_20px_0px_rgba(0,0,0,0.2)]" />
      <div className="content-stretch flex flex-col gap-[32px] items-start p-[25px] relative size-full">
        <Container46 />
        <Container53 />
      </div>
    </div>
  );
}

function Heading3() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Heading 3">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#f8fafc] text-[18px] tracking-[-0.45px] whitespace-nowrap">
        <p className="leading-[20px]">District Performance</p>
      </div>
    </div>
  );
}

function Container70() {
  return (
    <div className="h-[9px] relative shrink-0 w-[13.5px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.5 9">
        <g id="Container">
          <path d={svgPaths.p3b59ee80} fill="var(--fill-0, #94A3B8)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Container69() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-row items-center size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-between relative size-full">
          <Heading3 />
          <Container70 />
        </div>
      </div>
    </div>
  );
}

function Container74() {
  return (
    <div className="content-stretch flex flex-col items-start relative self-stretch shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#e1e2ed] text-[12px] whitespace-nowrap">
        <p className="leading-[16px]">District 4 (North)</p>
      </div>
    </div>
  );
}

function Container75() {
  return (
    <div className="content-stretch flex flex-col items-start relative self-stretch shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['JetBrains_Mono:Medium',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#22c55e] text-[12px] whitespace-nowrap">
        <p className="leading-[16px]">92.4%</p>
      </div>
    </div>
  );
}

function Container73() {
  return (
    <div className="content-stretch flex h-[16px] items-start justify-between relative shrink-0 w-full" data-name="Container">
      <Container74 />
      <Container75 />
    </div>
  );
}

function Background1() {
  return <div className="bg-[#32343d] h-[8px] relative rounded-[9999px] shrink-0 w-full" data-name="Background" />;
}

function Container72() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-name="Container">
      <Container73 />
      <Background1 />
    </div>
  );
}

function Container78() {
  return (
    <div className="content-stretch flex flex-col items-start relative self-stretch shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#e1e2ed] text-[12px] whitespace-nowrap">
        <p className="leading-[16px]">Central District</p>
      </div>
    </div>
  );
}

function Container79() {
  return (
    <div className="content-stretch flex flex-col items-start relative self-stretch shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['JetBrains_Mono:Medium',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#b4c5ff] text-[12px] whitespace-nowrap">
        <p className="leading-[16px]">78.1%</p>
      </div>
    </div>
  );
}

function Container77() {
  return (
    <div className="content-stretch flex h-[16px] items-start justify-between relative shrink-0 w-full" data-name="Container">
      <Container78 />
      <Container79 />
    </div>
  );
}

function Background2() {
  return <div className="bg-[#32343d] h-[8px] relative rounded-[9999px] shrink-0 w-full" data-name="Background" />;
}

function Container76() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-name="Container">
      <Container77 />
      <Background2 />
    </div>
  );
}

function Container82() {
  return (
    <div className="content-stretch flex flex-col items-start relative self-stretch shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#e1e2ed] text-[12px] whitespace-nowrap">
        <p className="leading-[16px]">Cyber Precinct</p>
      </div>
    </div>
  );
}

function Container83() {
  return (
    <div className="content-stretch flex flex-col items-start relative self-stretch shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['JetBrains_Mono:Medium',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#f59e0b] text-[12px] whitespace-nowrap">
        <p className="leading-[16px]">64.8%</p>
      </div>
    </div>
  );
}

function Container81() {
  return (
    <div className="content-stretch flex h-[16px] items-start justify-between relative shrink-0 w-full" data-name="Container">
      <Container82 />
      <Container83 />
    </div>
  );
}

function Background3() {
  return <div className="bg-[#32343d] h-[8px] relative rounded-[9999px] shrink-0 w-full" data-name="Background" />;
}

function Container80() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-name="Container">
      <Container81 />
      <Background3 />
    </div>
  );
}

function Container71() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[24px] items-start relative size-full">
        <Container72 />
        <Container76 />
        <Container80 />
      </div>
    </div>
  );
}

function DistrictPerformance() {
  return (
    <div className="backdrop-blur-[6px] bg-[rgba(15,23,42,0.4)] content-stretch flex flex-col gap-[32px] items-start pb-[45px] pt-[25px] px-[25px] relative rounded-[16px] shrink-0 w-[290.66px]" data-name="District Performance">
      <div aria-hidden className="absolute border border-[rgba(255,255,255,0.06)] border-solid inset-0 pointer-events-none rounded-[16px] shadow-[0px_4px_20px_0px_rgba(0,0,0,0.2)]" />
      <Container69 />
      <Container71 />
    </div>
  );
}

function Heading4() {
  return (
    <div className="content-stretch flex flex-col items-start mr-[-0.01px] pr-[41.35px] relative shrink-0" data-name="Heading 3">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#f8fafc] text-[18px] tracking-[-0.45px] whitespace-nowrap">
        <p className="leading-[20px] mb-0">Case</p>
        <p className="leading-[20px]">Throughput</p>
      </div>
    </div>
  );
}

function Container87() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[10px] uppercase whitespace-nowrap">
        <p className="leading-[20px]">NEW</p>
      </div>
    </div>
  );
}

function Container86() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative self-stretch shrink-0" data-name="Container">
      <div className="bg-[#b4c5ff] relative rounded-[9999px] shrink-0 size-[8px]" data-name="Background" />
      <Container87 />
    </div>
  );
}

function Container89() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[10px] uppercase whitespace-nowrap">
        <p className="leading-[20px]">CLOSED</p>
      </div>
    </div>
  );
}

function Container88() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative self-stretch shrink-0" data-name="Container">
      <div className="bg-[#22c55e] relative rounded-[9999px] shrink-0 size-[8px]" data-name="Background" />
      <Container89 />
    </div>
  );
}

function Container85() {
  return (
    <div className="content-stretch flex gap-[16px] h-[20px] items-start relative shrink-0" data-name="Container">
      <Container86 />
      <Container88 />
    </div>
  );
}

function Container84() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-between relative size-full">
        <Heading4 />
        <Container85 />
      </div>
    </div>
  );
}

function Container92() {
  return (
    <div className="content-stretch flex gap-[4px] items-end relative shrink-0" data-name="Container">
      <div className="bg-[rgba(180,197,255,0.3)] h-[80px] relative rounded-tl-[2px] rounded-tr-[2px] shrink-0 w-[24px]" data-name="Overlay" />
      <div className="bg-[#22c55e] h-[64px] relative rounded-tl-[2px] rounded-tr-[2px] shrink-0 w-[24px]" data-name="Background" />
    </div>
  );
}

function Margin1() {
  return (
    <div className="content-stretch flex flex-col items-start pt-[4px] relative shrink-0" data-name="Margin">
      <div className="[word-break:break-word] flex flex-col font-['JetBrains_Mono:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#94a3b8] text-[10px] whitespace-nowrap">
        <p className="leading-[20px]">WK 31</p>
      </div>
    </div>
  );
}

function Container91() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-center relative shrink-0" data-name="Container">
      <Container92 />
      <Margin1 />
    </div>
  );
}

function Container94() {
  return (
    <div className="content-stretch flex gap-[4px] items-end relative shrink-0" data-name="Container">
      <div className="bg-[rgba(180,197,255,0.3)] h-[112px] relative rounded-tl-[2px] rounded-tr-[2px] shrink-0 w-[24px]" data-name="Overlay" />
      <div className="bg-[#22c55e] h-[96px] relative rounded-tl-[2px] rounded-tr-[2px] shrink-0 w-[24px]" data-name="Background" />
    </div>
  );
}

function Margin2() {
  return (
    <div className="content-stretch flex flex-col items-start pt-[4px] relative shrink-0" data-name="Margin">
      <div className="[word-break:break-word] flex flex-col font-['JetBrains_Mono:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#94a3b8] text-[10px] whitespace-nowrap">
        <p className="leading-[20px]">WK 32</p>
      </div>
    </div>
  );
}

function Container93() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-center relative shrink-0" data-name="Container">
      <Container94 />
      <Margin2 />
    </div>
  );
}

function Container96() {
  return (
    <div className="content-stretch flex items-end pr-[28px] relative shrink-0" data-name="Container">
      <div className="bg-[rgba(180,197,255,0.3)] h-[128px] relative rounded-tl-[2px] rounded-tr-[2px] shrink-0 w-[24px]" data-name="Overlay" />
    </div>
  );
}

function Margin3() {
  return (
    <div className="content-stretch flex flex-col items-start pt-[4px] relative shrink-0" data-name="Margin">
      <div className="[word-break:break-word] flex flex-col font-['JetBrains_Mono:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#94a3b8] text-[10px] whitespace-nowrap">
        <p className="leading-[20px]">WK 33</p>
      </div>
    </div>
  );
}

function Container95() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-center relative shrink-0" data-name="Container">
      <Container96 />
      <Margin3 />
    </div>
  );
}

function Container90() {
  return (
    <div className="h-[144px] relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-row items-end size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-end justify-between px-[16px] relative size-full">
          <Container91 />
          <Container93 />
          <Container95 />
        </div>
      </div>
    </div>
  );
}

function CaseThroughput() {
  return (
    <div className="backdrop-blur-[6px] bg-[rgba(15,23,42,0.4)] content-stretch flex flex-col gap-[32px] items-start p-[25px] relative rounded-[16px] shrink-0 w-[290.67px]" data-name="Case Throughput">
      <div aria-hidden className="absolute border border-[rgba(255,255,255,0.06)] border-solid inset-0 pointer-events-none rounded-[16px] shadow-[0px_4px_20px_0px_rgba(0,0,0,0.2)]" />
      <Container84 />
      <Container90 />
    </div>
  );
}

function Container68() {
  return (
    <div className="content-stretch flex gap-[32px] items-start justify-center relative shrink-0 w-full" data-name="Container">
      <DistrictPerformance />
      <CaseThroughput />
    </div>
  );
}

function CrimeForecastingLeft() {
  return (
    <div className="col-[1/span_8] content-stretch flex flex-col gap-[32px] items-start justify-self-stretch pb-[385.5px] relative row-1 self-start shrink-0" data-name="Crime Forecasting (Left)">
      <OverlayBorderShadowOverlayBlur5 />
      <Container68 />
    </div>
  );
}

function Container98() {
  return (
    <div className="h-[20px] relative shrink-0 w-[19.012px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19.0118 20">
        <g id="Container">
          <path d={svgPaths.p179fa680} fill="var(--fill-0, #7C3AED)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Heading5() {
  return (
    <div className="content-stretch flex flex-col items-start pr-[29.48px] relative shrink-0" data-name="Heading 3">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#f8fafc] text-[18px] whitespace-nowrap">
        <p className="leading-[20px] mb-0">Strategic</p>
        <p className="leading-[20px]">Intelligence</p>
      </div>
    </div>
  );
}

function Container97() {
  return (
    <div className="mr-[-0.01px] relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[15.99px] items-center relative size-full">
        <Container98 />
        <Heading5 />
      </div>
    </div>
  );
}

function Background4() {
  return (
    <div className="bg-[#7c3aed] relative rounded-[4px] shrink-0" data-name="Background">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pl-[8px] pr-[13.31px] py-[2px] relative size-full">
        <div className="[word-break:break-word] flex flex-col font-['Inter:Black',sans-serif] font-black justify-center leading-[0] not-italic relative shrink-0 text-[10px] text-white tracking-[-0.5px] uppercase whitespace-nowrap">
          <p className="leading-[20px] mb-0">LIVE</p>
          <p className="leading-[20px]">ANALYSIS</p>
        </div>
      </div>
    </div>
  );
}

function OverlayHorizontalBorder() {
  return (
    <div className="bg-[rgba(124,58,237,0.1)] relative shrink-0 w-full" data-name="Overlay+HorizontalBorder">
      <div aria-hidden className="absolute border-[rgba(124,58,237,0.3)] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-between pb-[25px] pt-[24px] px-[24px] relative size-full">
          <Container97 />
          <Background4 />
        </div>
      </div>
    </div>
  );
}

function Heading6() {
  return (
    <div className="content-stretch flex flex-col items-start pr-[62.67px] relative shrink-0" data-name="Heading 4">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Black',sans-serif] font-black justify-center leading-[0] not-italic relative shrink-0 text-[#7c3aed] text-[11px] tracking-[1.1px] uppercase whitespace-nowrap">
        <p className="leading-[20px] mb-0">EXECUTIVE</p>
        <p className="leading-[20px]">SUMMARY</p>
      </div>
    </div>
  );
}

function OverlayBorder1() {
  return (
    <div className="bg-[rgba(34,197,94,0.1)] content-stretch flex flex-col items-start pl-[9px] pr-[29.56px] py-[3px] relative rounded-[9999px] shrink-0" data-name="Overlay+Border">
      <div aria-hidden className="absolute border border-[rgba(34,197,94,0.3)] border-solid inset-0 pointer-events-none rounded-[9999px]" />
      <div className="[word-break:break-word] flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#22c55e] text-[10px] whitespace-nowrap">
        <p className="leading-[20px] mb-0">94%</p>
        <p className="leading-[20px]">CONFIDENCE</p>
      </div>
    </div>
  );
}

function Container100() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-name="Container">
      <Heading6 />
      <OverlayBorder1 />
    </div>
  );
}

function Container101() {
  return (
    <div className="content-stretch flex flex-col items-start opacity-90 pb-[0.625px] relative shrink-0 w-full" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#e1e2ed] text-[14px] w-full">
        <p className="leading-[22.75px] mb-0">Crime complexity in the digital</p>
        <p className="leading-[22.75px] mb-0">sector has increased by 14.2% YoY.</p>
        <p className="leading-[22.75px] mb-0">AI models suggest a migration of</p>
        <p className="leading-[22.75px] mb-0">traditional fraud to bot-assisted</p>
        <p className="leading-[22.75px] mb-0">crypto-hijacking in industrial</p>
        <p className="leading-[22.75px]">corridors.</p>
      </div>
    </div>
  );
}

function Section() {
  return (
    <div className="content-stretch flex flex-col gap-[14.875px] items-start relative shrink-0 w-full" data-name="Section">
      <Container100 />
      <Container101 />
    </div>
  );
}

function Heading7() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Heading 4">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Black',sans-serif] font-black justify-center leading-[0] not-italic relative shrink-0 text-[#7c3aed] text-[11px] tracking-[1.1px] uppercase w-full">
        <p className="leading-[20px]">EMERGING PATTERNS</p>
      </div>
    </div>
  );
}

function Margin4() {
  return (
    <div className="h-[17.833px] relative shrink-0 w-[18.333px]" data-name="Margin">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18.3333 17.8333">
        <g id="Margin">
          <path d={svgPaths.p24c82900} fill="var(--fill-0, #EF4444)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Container105() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#e1e2ed] text-[14px] whitespace-nowrap">
        <p className="leading-[20px]">Cyber-fraud Surge</p>
      </div>
    </div>
  );
}

function Container106() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[11px] whitespace-nowrap">
        <p className="leading-[20px] mb-0">Targeting regional retail banking</p>
        <p className="leading-[20px]">nodes.</p>
      </div>
    </div>
  );
}

function Container104() {
  return (
    <div className="content-stretch flex flex-col gap-[2px] items-start relative shrink-0 w-[167.09px]" data-name="Container">
      <Container105 />
      <Container106 />
    </div>
  );
}

function Container103() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[16px] items-start relative size-full">
        <Margin4 />
        <Container104 />
      </div>
    </div>
  );
}

function OverlayBorder2() {
  return (
    <div className="bg-[rgba(40,42,50,0.4)] relative rounded-[12px] shrink-0 w-full" data-name="Overlay+Border">
      <div aria-hidden className="absolute border border-[rgba(67,70,85,0.2)] border-solid inset-0 pointer-events-none rounded-[12px]" />
      <div className="content-stretch flex flex-col items-start p-[17px] relative size-full">
        <Container103 />
      </div>
    </div>
  );
}

function Margin5() {
  return (
    <div className="h-[18.667px] relative shrink-0 w-[16.667px]" data-name="Margin">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.6667 18.6667">
        <g id="Margin">
          <path d={svgPaths.p19831100} fill="var(--fill-0, #F59E0B)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Container109() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#e1e2ed] text-[14px] whitespace-nowrap">
        <p className="leading-[20px]">Narcotics Shift</p>
      </div>
    </div>
  );
}

function Container110() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[11px] whitespace-nowrap">
        <p className="leading-[20px] mb-0">12% increase in rail-side</p>
        <p className="leading-[20px]">anomalies.</p>
      </div>
    </div>
  );
}

function Container108() {
  return (
    <div className="content-stretch flex flex-col gap-[2px] items-start relative shrink-0 w-[127.08px]" data-name="Container">
      <Container109 />
      <Container110 />
    </div>
  );
}

function Container107() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[16px] items-start relative size-full">
        <Margin5 />
        <Container108 />
      </div>
    </div>
  );
}

function OverlayBorder3() {
  return (
    <div className="bg-[rgba(40,42,50,0.4)] relative rounded-[12px] shrink-0 w-full" data-name="Overlay+Border">
      <div aria-hidden className="absolute border border-[rgba(67,70,85,0.2)] border-solid inset-0 pointer-events-none rounded-[12px]" />
      <div className="content-stretch flex flex-col items-start p-[17px] relative size-full">
        <Container107 />
      </div>
    </div>
  );
}

function Container102() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full" data-name="Container">
      <OverlayBorder2 />
      <OverlayBorder3 />
    </div>
  );
}

function Section1() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-start relative shrink-0 w-full" data-name="Section">
      <Heading7 />
      <Container102 />
    </div>
  );
}

function Heading8() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Heading 4">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Black',sans-serif] font-black justify-center leading-[0] not-italic relative shrink-0 text-[#7c3aed] text-[11px] tracking-[1.1px] uppercase w-full">
        <p className="leading-[20px]">OPERATIONAL RECOMMENDATIONS</p>
      </div>
    </div>
  );
}

function Container112() {
  return (
    <div className="content-stretch flex flex-col items-start mr-[-0.01px] pr-[35.77px] relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#7c3aed] text-[14px] uppercase whitespace-nowrap">
        <p className="leading-[20px] mb-0">DEPLOY TASK FORCE</p>
        <p className="leading-[20px]">DELTA</p>
      </div>
    </div>
  );
}

function Container113() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Container">
          <path d={svgPaths.p1a406200} fill="var(--fill-0, #7C3AED)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Container111() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-between relative size-full">
        <Container112 />
        <Container113 />
      </div>
    </div>
  );
}

function Container114() {
  return (
    <div className="opacity-70 relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <div className="[word-break:break-word] flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#c3c6d7] text-[11px] w-full">
          <p className="leading-[20px] mb-0">Automated intercept routine 82-X</p>
          <p className="leading-[20px]">ready.</p>
        </div>
      </div>
    </div>
  );
}

function Button5() {
  return (
    <div className="bg-[rgba(124,58,237,0.1)] relative rounded-[12px] shrink-0 w-full" data-name="Button">
      <div aria-hidden className="absolute border border-[rgba(124,58,237,0.3)] border-solid inset-0 pointer-events-none rounded-[12px]" />
      <div className="content-stretch flex flex-col gap-[4px] items-start p-[17px] relative size-full">
        <Container111 />
        <Container114 />
      </div>
    </div>
  );
}

function Section2() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full" data-name="Section">
      <Heading8 />
      <Button5 />
    </div>
  );
}

function Container99() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[32px] items-start p-[24px] relative size-full">
        <Section />
        <div className="bg-[rgba(67,70,85,0.2)] h-px relative shrink-0 w-full" data-name="Horizontal Divider" />
        <Section1 />
        <div className="bg-[rgba(67,70,85,0.2)] h-px relative shrink-0 w-full" data-name="Horizontal Divider" />
        <Section2 />
      </div>
    </div>
  );
}

function OverlayBorderShadowOverlayBlur6() {
  return (
    <div className="backdrop-blur-[6px] bg-[rgba(15,23,42,0.4)] relative rounded-[16px] shrink-0 w-full" data-name="Overlay+Border+Shadow+OverlayBlur">
      <div className="content-stretch flex flex-col items-start overflow-clip p-px relative rounded-[inherit] size-full">
        <OverlayHorizontalBorder />
        <Container99 />
      </div>
      <div aria-hidden className="absolute border border-[rgba(124,58,237,0.2)] border-solid inset-0 pointer-events-none rounded-[16px] shadow-[0px_0px_20px_-5px_rgba(124,58,237,0.3)]" />
    </div>
  );
}

function Heading9() {
  return (
    <div className="relative shrink-0 w-full" data-name="Heading 3">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <div className="[word-break:break-word] flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#f8fafc] text-[18px] tracking-[-0.45px] w-full">
          <p className="leading-[20px]">Crime Category Distribution</p>
        </div>
      </div>
    </div>
  );
}

function Container117() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[40px]" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['JetBrains_Mono:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#94a3b8] text-[12px] whitespace-nowrap">
        <p className="leading-[16px]">42%</p>
      </div>
    </div>
  );
}

function Container119() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#f8fafc] text-[12px] w-full">
        <p className="leading-[16px]">Cyber Crimes</p>
      </div>
    </div>
  );
}

function Background5() {
  return <div className="bg-[#282a32] h-[6px] relative rounded-[9999px] shrink-0 w-full" data-name="Background" />;
}

function Container118() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start min-w-px relative" data-name="Container">
      <Container119 />
      <Background5 />
    </div>
  );
}

function Container116() {
  return (
    <div className="content-stretch flex gap-[24px] items-center relative shrink-0 w-full" data-name="Container">
      <Container117 />
      <Container118 />
    </div>
  );
}

function Container121() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[40px]" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['JetBrains_Mono:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#94a3b8] text-[12px] whitespace-nowrap">
        <p className="leading-[16px]">28%</p>
      </div>
    </div>
  );
}

function Container123() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#f8fafc] text-[12px] w-full">
        <p className="leading-[16px]">Violent Crime</p>
      </div>
    </div>
  );
}

function Background6() {
  return <div className="bg-[#282a32] h-[6px] relative rounded-[9999px] shrink-0 w-full" data-name="Background" />;
}

function Container122() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start min-w-px relative" data-name="Container">
      <Container123 />
      <Background6 />
    </div>
  );
}

function Container120() {
  return (
    <div className="content-stretch flex gap-[24px] items-center relative shrink-0 w-full" data-name="Container">
      <Container121 />
      <Container122 />
    </div>
  );
}

function Container125() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[40px]" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['JetBrains_Mono:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#94a3b8] text-[12px] whitespace-nowrap">
        <p className="leading-[16px]">30%</p>
      </div>
    </div>
  );
}

function Container127() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#f8fafc] text-[12px] w-full">
        <p className="leading-[16px]">Property Theft</p>
      </div>
    </div>
  );
}

function Background7() {
  return <div className="bg-[#282a32] h-[6px] relative rounded-[9999px] shrink-0 w-full" data-name="Background" />;
}

function Container126() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start min-w-px relative" data-name="Container">
      <Container127 />
      <Background7 />
    </div>
  );
}

function Container124() {
  return (
    <div className="content-stretch flex gap-[24px] items-center relative shrink-0 w-full" data-name="Container">
      <Container125 />
      <Container126 />
    </div>
  );
}

function Container115() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[24px] items-start relative size-full">
        <Container116 />
        <Container120 />
        <Container124 />
      </div>
    </div>
  );
}

function CrimeCategoryDistribution() {
  return (
    <div className="backdrop-blur-[6px] bg-[rgba(15,23,42,0.4)] relative rounded-[16px] shrink-0 w-full" data-name="Crime Category Distribution">
      <div aria-hidden className="absolute border border-[rgba(255,255,255,0.06)] border-solid inset-0 pointer-events-none rounded-[16px] shadow-[0px_4px_20px_0px_rgba(0,0,0,0.2)]" />
      <div className="content-stretch flex flex-col gap-[32px] items-start p-[25px] relative size-full">
        <Heading9 />
        <Container115 />
      </div>
    </div>
  );
}

function AiIntelligencePanelRight() {
  return (
    <div className="col-[9/span_4] content-stretch flex flex-col gap-[32px] items-start justify-self-stretch relative row-1 self-start shrink-0" data-name="AI Intelligence Panel (Right)">
      <OverlayBorderShadowOverlayBlur6 />
      <CrimeCategoryDistribution />
    </div>
  );
}

function MainAnalyticsGrid() {
  return (
    <div className="absolute gap-x-[32px] gap-y-[32px] grid grid-cols-[repeat(12,minmax(0,1fr))] grid-rows-[_1137.50px] left-[32px] right-[32px] top-[558px]" data-name="Main Analytics Grid">
      <CrimeForecastingLeft />
      <AiIntelligencePanelRight />
    </div>
  );
}

function MainContent() {
  return (
    <div className="bg-[#020817] flex-[1_0_0] min-h-px relative w-full" data-name="Main Content">
      <PageHeader />
      <FilterBar />
      <KpiGrid />
      <MainAnalyticsGrid />
    </div>
  );
}

function Container129() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[12px] tracking-[0.6px] uppercase whitespace-nowrap">
        <p className="leading-[16px]">SENTINELAI</p>
      </div>
    </div>
  );
}

function Container130() {
  return (
    <div className="h-[7px] relative shrink-0 w-[4.317px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4.31667 7">
        <g id="Container">
          <path d={svgPaths.p35022f90} fill="var(--fill-0, #94A3B8)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Container131() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#e1e2ed] text-[12px] tracking-[0.6px] uppercase whitespace-nowrap">
        <p className="leading-[16px]">ANALYTICS</p>
      </div>
    </div>
  );
}

function Nav() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-name="Nav">
      <Container129 />
      <Container130 />
      <Container131 />
    </div>
  );
}

function Container133() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px overflow-clip relative" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[14px] text-[rgba(148,163,184,0.5)] w-full">
        <p className="leading-[normal]">Search analytics or case IDs...</p>
      </div>
    </div>
  );
}

function Input() {
  return (
    <div className="bg-[#282a32] h-[40px] relative rounded-[12px] shrink-0 w-full" data-name="Input">
      <div className="flex flex-row justify-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-start justify-center pl-[40px] pr-[16px] py-[11.5px] relative size-full">
          <Container133 />
        </div>
      </div>
    </div>
  );
}

function Container134() {
  return (
    <div className="absolute bottom-1/4 content-stretch flex flex-col items-start left-[16px] top-1/4" data-name="Container">
      <div className="relative shrink-0 size-[15px]" data-name="Icon">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15 15">
          <path d={svgPaths.p2dbaedc0} fill="var(--fill-0, #C3C6D7)" id="Icon" />
        </svg>
      </div>
    </div>
  );
}

function Container132() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[320px]" data-name="Container">
      <Input />
      <Container134 />
    </div>
  );
}

function Margin6() {
  return (
    <div className="content-stretch flex flex-col items-start pl-[24px] relative shrink-0 w-[344px]" data-name="Margin">
      <Container132 />
    </div>
  );
}

function Container128() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[24px] items-center relative size-full">
        <Nav />
        <Margin6 />
      </div>
    </div>
  );
}

function Container136() {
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

function Button6() {
  return (
    <div className="content-stretch flex items-center justify-center relative rounded-[9999px] shrink-0 size-[40px]" data-name="Button">
      <Container136 />
      <div className="absolute bg-[#ef4444] right-[8px] rounded-[9999px] size-[8px] top-[8px]" data-name="Background+Border">
        <div aria-hidden className="absolute border border-[#11131b] border-solid inset-0 pointer-events-none rounded-[9999px]" />
      </div>
    </div>
  );
}

function Container137() {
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

function Button7() {
  return (
    <div className="content-stretch flex items-center justify-center relative rounded-[9999px] shrink-0 size-[40px]" data-name="Button">
      <Container137 />
    </div>
  );
}

function Margin7() {
  return (
    <div className="content-stretch flex flex-col h-[32px] items-start px-[8px] relative shrink-0 w-[17px]" data-name="Margin">
      <div className="bg-[#434655] h-[32px] relative shrink-0 w-px" data-name="Vertical Divider" />
    </div>
  );
}

function User() {
  return (
    <div className="pointer-events-none relative rounded-[9999px] shrink-0 size-[32px]" data-name="User">
      <div className="absolute inset-0 overflow-hidden rounded-[9999px]">
        <img alt="" className="absolute left-0 max-w-none size-full top-0" src={imgUser} />
      </div>
      <div aria-hidden className="absolute border border-[#434655] border-solid inset-0 rounded-[9999px]" />
    </div>
  );
}

function Container139() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#e1e2ed] text-[14px] whitespace-nowrap">
        <p className="leading-[20px]">V. Sterling</p>
      </div>
    </div>
  );
}

function Container138() {
  return (
    <div className="content-stretch flex gap-[8px] items-center px-[8px] py-[4px] relative rounded-[8px] shrink-0" data-name="Container">
      <User />
      <Container139 />
    </div>
  );
}

function Container135() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[16px] items-center relative size-full">
        <Button6 />
        <Button7 />
        <Margin7 />
        <Container138 />
      </div>
    </div>
  );
}

function HeaderTopNavBarStandardized() {
  return (
    <div className="absolute bg-[#11131b] content-stretch flex h-[72px] items-center justify-between left-0 pb-px px-[32px] right-0 top-0" data-name="Header - TopNavBar (Standardized)">
      <div aria-hidden className="absolute border-[#434655] border-b border-solid inset-0 pointer-events-none" />
      <Container128 />
      <Container135 />
    </div>
  );
}

function Container141() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-name="Container">
      <div className="bg-[#22c55e] relative rounded-[9999px] shrink-0 size-[6px]" data-name="Background" />
      <div className="[word-break:break-word] flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#22c55e] text-[10px] tracking-[1px] uppercase whitespace-nowrap">
        <p className="leading-[20px]">SYSTEM LIVE</p>
      </div>
    </div>
  );
}

function Container142() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['JetBrains_Mono:Medium',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#c3c6d7] text-[10px] tracking-[1px] uppercase whitespace-nowrap">
        <p className="leading-[20px]">LAST SYNC: 2M AGO</p>
      </div>
    </div>
  );
}

function Container143() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#c3c6d7] text-[10px] tracking-[1px] uppercase whitespace-nowrap">
        <p className="leading-[20px]">JURISDICTION: DISTRICT 4</p>
      </div>
    </div>
  );
}

function Container140() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[32px] items-center relative size-full">
        <Container141 />
        <div className="bg-[#434655] h-[16px] relative shrink-0 w-px" data-name="Vertical Divider" />
        <Container142 />
        <div className="bg-[#434655] h-[16px] relative shrink-0 w-px" data-name="Vertical Divider" />
        <Container143 />
      </div>
    </div>
  );
}

function Container145() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['JetBrains_Mono:Medium',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#7c3aed] text-[10px] tracking-[1px] uppercase whitespace-nowrap">
        <p className="leading-[20px]">AI MODEL: V4.2 ONLINE</p>
      </div>
    </div>
  );
}

function Container147() {
  return (
    <div className="h-[12.25px] relative shrink-0 w-[9.333px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9.33333 12.25">
        <g id="Container">
          <path d={svgPaths.p27c49100} fill="var(--fill-0, #2563EB)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Container146() {
  return (
    <div className="content-stretch flex gap-[7.99px] items-center relative shrink-0" data-name="Container">
      <Container147 />
      <div className="[word-break:break-word] flex flex-col font-['Inter:Black',sans-serif] font-black justify-center leading-[0] not-italic relative shrink-0 text-[#2563eb] text-[10px] tracking-[1px] uppercase whitespace-nowrap">
        <p className="leading-[20px]">SECURE SESSION</p>
      </div>
    </div>
  );
}

function Container144() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[32px] items-center relative size-full">
        <Container145 />
        <div className="bg-[#434655] h-[16px] relative shrink-0 w-px" data-name="Vertical Divider" />
        <Container146 />
      </div>
    </div>
  );
}

function StandardizedGlobalFooter() {
  return (
    <div className="absolute bg-[#0c0e16] bottom-0 content-stretch flex h-[40px] items-center justify-between left-0 pb-[4px] pt-[5px] px-[32px] right-0" data-name="Standardized Global Footer">
      <div aria-hidden className="absolute border-[#434655] border-solid border-t inset-0 pointer-events-none" />
      <Container140 />
      <Container144 />
    </div>
  );
}

function MainWrapper() {
  return (
    <div className="flex-[1_0_0] h-full min-h-[1024px] min-w-px relative" data-name="Main Wrapper">
      <div className="flex flex-col justify-center min-h-[inherit] overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col items-start justify-center min-h-[inherit] pt-[72px] relative size-full">
          <MainContent />
          <HeaderTopNavBarStandardized />
          <StandardizedGlobalFooter />
        </div>
      </div>
    </div>
  );
}

function Container149() {
  return (
    <div className="h-[19.225px] relative shrink-0 w-[16px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 19.225">
        <g id="Container">
          <path d={svgPaths.pc43eb00} fill="var(--fill-0, #EEEFFF)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Background8() {
  return (
    <div className="bg-[#2563eb] content-stretch flex items-center justify-center relative rounded-[12px] shrink-0 size-[40px]" data-name="Background">
      <Container149 />
    </div>
  );
}

function Heading1() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Heading 2">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#b4c5ff] text-[20px] tracking-[-0.5px] whitespace-nowrap">
        <p className="leading-[25px]">SentinelAI</p>
      </div>
    </div>
  );
}

function Container151() {
  return (
    <div className="content-stretch flex flex-col items-start opacity-70 relative shrink-0 w-full" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#c3c6d7] text-[10px] tracking-[1px] uppercase whitespace-nowrap">
        <p className="leading-[20px]">COMMAND CENTER</p>
      </div>
    </div>
  );
}

function Container150() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[111.23px]" data-name="Container">
      <Heading1 />
      <Container151 />
    </div>
  );
}

function Container148() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[16px] items-center px-[8px] relative size-full">
          <Background8 />
          <Container150 />
        </div>
      </div>
    </div>
  );
}

function Margin8() {
  return (
    <div className="relative shrink-0 w-full" data-name="Margin">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pb-[32px] relative size-full">
        <Container148 />
      </div>
    </div>
  );
}

function Container152() {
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

function Container153() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#c3c6d7] text-[14px] whitespace-nowrap">
        <p className="leading-[20px]">Dashboard</p>
      </div>
    </div>
  );
}

function Link() {
  return (
    <div className="relative rounded-[8px] shrink-0 w-full" data-name="Link">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[16px] items-center px-[16px] py-[8px] relative size-full">
          <Container152 />
          <Container153 />
        </div>
      </div>
    </div>
  );
}

function Container154() {
  return (
    <div className="h-[20px] relative shrink-0 w-[19.012px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19.0118 20">
        <g id="Container">
          <path d={svgPaths.p20f2db00} fill="var(--fill-0, #C3C6D7)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Container155() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#c3c6d7] text-[14px] whitespace-nowrap">
        <p className="leading-[20px]">AI Investigation</p>
      </div>
    </div>
  );
}

function Link1() {
  return (
    <div className="relative rounded-[8px] shrink-0 w-full" data-name="Link">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[16px] items-center px-[16px] py-[8px] relative size-full">
          <Container154 />
          <Container155 />
        </div>
      </div>
    </div>
  );
}

function Container156() {
  return (
    <div className="h-[16px] relative shrink-0 w-[20px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 16">
        <g id="Container">
          <path d={svgPaths.p2a8bfa60} fill="var(--fill-0, #C3C6D7)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Container157() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#c3c6d7] text-[14px] whitespace-nowrap">
        <p className="leading-[20px]">Cases</p>
      </div>
    </div>
  );
}

function Link2() {
  return (
    <div className="relative rounded-[8px] shrink-0 w-full" data-name="Link">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[16px] items-center px-[16px] py-[8px] relative size-full">
          <Container156 />
          <Container157 />
        </div>
      </div>
    </div>
  );
}

function Container158() {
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

function Container159() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#c3c6d7] text-[14px] whitespace-nowrap">
        <p className="leading-[20px]">Crime Map</p>
      </div>
    </div>
  );
}

function Link3() {
  return (
    <div className="relative rounded-[8px] shrink-0 w-full" data-name="Link">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[16px] items-center px-[16px] py-[8px] relative size-full">
          <Container158 />
          <Container159 />
        </div>
      </div>
    </div>
  );
}

function Container160() {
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

function Container161() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#c3c6d7] text-[14px] whitespace-nowrap">
        <p className="leading-[20px]">Network Analysis</p>
      </div>
    </div>
  );
}

function Link4() {
  return (
    <div className="relative rounded-[8px] shrink-0 w-full" data-name="Link">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[16px] items-center px-[16px] py-[8px] relative size-full">
          <Container160 />
          <Container161 />
        </div>
      </div>
    </div>
  );
}

function Container162() {
  return (
    <div className="h-[17px] relative shrink-0 w-[22px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 22 17">
        <g id="Container">
          <path d={svgPaths.paad5c90} fill="var(--fill-0, white)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Container163() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[14px] text-white whitespace-nowrap">
        <p className="leading-[20px]">Analytics</p>
      </div>
    </div>
  );
}

function Link5() {
  return (
    <div className="bg-[#2563eb] relative rounded-[8px] shrink-0 w-full" data-name="Link">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[16px] items-center px-[16px] py-[8px] relative size-full">
          <Container162 />
          <Container163 />
        </div>
      </div>
    </div>
  );
}

function Container164() {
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

function Container165() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#c3c6d7] text-[14px] whitespace-nowrap">
        <p className="leading-[20px]">Reports</p>
      </div>
    </div>
  );
}

function Link6() {
  return (
    <div className="relative rounded-[8px] shrink-0 w-full" data-name="Link">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[16px] items-center px-[16px] py-[8px] relative size-full">
          <Container164 />
          <Container165 />
        </div>
      </div>
    </div>
  );
}

function Container166() {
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

function Container167() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#c3c6d7] text-[14px] whitespace-nowrap">
        <p className="leading-[20px]">Settings</p>
      </div>
    </div>
  );
}

function Link7() {
  return (
    <div className="relative rounded-[8px] shrink-0 w-full" data-name="Link">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[16px] items-center px-[16px] py-[8px] relative size-full">
          <Container166 />
          <Container167 />
        </div>
      </div>
    </div>
  );
}

function Nav1() {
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

function Container168() {
  return (
    <div className="relative shrink-0 size-[14px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
        <g id="Container">
          <path d={svgPaths.p2bb32400} fill="var(--fill-0, #EEEFFF)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Container169() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#eeefff] text-[14px] text-center whitespace-nowrap">
        <p className="leading-[20px]">New Case</p>
      </div>
    </div>
  );
}

function Button8() {
  return (
    <div className="bg-[#2563eb] content-stretch flex gap-[8px] items-center justify-center py-[16px] relative rounded-[16px] shrink-0 w-full" data-name="Button">
      <Container168 />
      <Container169 />
    </div>
  );
}

function ButtonMargin() {
  return (
    <div className="relative shrink-0 w-full" data-name="Button:margin">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[32px] relative size-full">
        <Button8 />
      </div>
    </div>
  );
}

function AsideSideNavBar() {
  return (
    <div className="absolute bg-[#191b23] bottom-0 content-stretch flex flex-col items-start left-0 pl-[16px] pr-[17px] py-[16px] top-0 w-[280px]" data-name="Aside - SideNavBar">
      <div aria-hidden className="absolute border-[#434655] border-r border-solid inset-0 pointer-events-none" />
      <Margin8 />
      <Nav1 />
      <ButtonMargin />
    </div>
  );
}

export default function SentinelAiCrimeAnalyticsFinalOperationalPolish() {
  return (
    <div className="content-stretch flex items-start justify-center pl-[280px] relative size-full" style={{ backgroundImage: "linear-gradient(90deg, rgb(2, 8, 23) 0%, rgb(2, 8, 23) 100%), linear-gradient(90deg, rgb(255, 255, 255) 0%, rgb(255, 255, 255) 100%)" }} data-name="SentinelAI - Crime Analytics (Final Operational Polish)">
      <MainWrapper />
      <AsideSideNavBar />
    </div>
  );
}