import svgPaths from "@/assets/icons/generated/svg-2netpv4imu";
import imgMapCanvas from "@/assets/images/crime-map-overlay.png";

function Container2() {
  return (
    <div className="content-stretch flex flex-col items-start pr-[25.23px] relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#22c55e] text-[10px] tracking-[1px] uppercase whitespace-nowrap">
        <p className="leading-[15px] mb-0">SYSTEM</p>
        <p className="leading-[15px]">LIVE</p>
      </div>
    </div>
  );
}

function Container1() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-name="Container">
      <div className="bg-[#22c55e] h-[8px] relative rounded-[9999px] shrink-0 w-[7.58px]" data-name="Background" />
      <Container2 />
    </div>
  );
}

function Container5() {
  return (
    <div className="h-[13.5px] relative shrink-0 w-[43.2px]" data-name="Container">
      <div className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-['JetBrains_Mono:Regular',sans-serif] font-normal justify-center leading-[0] left-0 text-[#94a3b8] text-[9px] top-[6px] whitespace-nowrap">
        <p className="leading-[13.5px]">14:32:01</p>
      </div>
    </div>
  );
}

function Container6() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#c3c6d7] text-[11px] whitespace-nowrap">
        <p className="leading-[16.5px]">FIR-2025-1890 Registered: Sector 4 North</p>
      </div>
    </div>
  );
}

function Container4() {
  return (
    <div className="-translate-y-1/2 absolute content-stretch flex gap-[8px] items-center left-0 top-1/2" data-name="Container">
      <Container5 />
      <Container6 />
    </div>
  );
}

function Container8() {
  return (
    <div className="h-[13.5px] relative shrink-0 w-[43.2px]" data-name="Container">
      <div className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-['JetBrains_Mono:Regular',sans-serif] font-normal justify-center leading-[0] left-0 text-[#94a3b8] text-[9px] top-[6px] whitespace-nowrap">
        <p className="leading-[13.5px]">14:31:55</p>
      </div>
    </div>
  );
}

function Container9() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#7c3aed] text-[11px] whitespace-nowrap">
        <p className="leading-[16.5px]">AI Hotspot detected near Hebbal</p>
      </div>
    </div>
  );
}

function Container7() {
  return (
    <div className="-translate-y-1/2 absolute content-stretch flex gap-[8.01px] items-center left-[285.32px] top-1/2" data-name="Container">
      <Container8 />
      <Container9 />
    </div>
  );
}

function Container3() {
  return (
    <div className="h-[16.5px] max-w-[672px] overflow-auto relative shrink-0 w-[483.58px]" data-name="Container">
      <Container4 />
      <Container7 />
    </div>
  );
}

function Container() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[32px] items-center relative size-full">
        <Container1 />
        <div className="bg-[#434655] h-[24px] relative shrink-0 w-[0.95px]" data-name="Vertical Divider" />
        <Container3 />
      </div>
    </div>
  );
}

function Container11() {
  return (
    <div className="content-stretch flex flex-col items-start pr-[5.84px] relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['JetBrains_Mono:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#94a3b8] text-[10px] whitespace-nowrap">
        <p className="leading-[15px] mb-0">Last Sync: 14:32:05</p>
        <p className="leading-[15px]">IST</p>
      </div>
    </div>
  );
}

function Container13() {
  return (
    <div className="content-stretch flex flex-col items-start pr-[22.11px] relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[10px] tracking-[1px] uppercase whitespace-nowrap">
        <p className="leading-[15px] mb-0">KARNATAKA STATE</p>
        <p className="leading-[15px]">POLICE</p>
      </div>
    </div>
  );
}

function Container14() {
  return (
    <div className="h-[11.667px] relative shrink-0 w-[9.333px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9.33333 11.6667">
        <g id="Container">
          <path d={svgPaths.pf270e00} fill="var(--fill-0, #B4C5FF)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Container12() {
  return (
    <div className="content-stretch flex gap-[5.99px] items-center relative shrink-0" data-name="Container">
      <Container13 />
      <Container14 />
    </div>
  );
}

function Container10() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[24.01px] items-center relative size-full">
        <Container11 />
        <Container12 />
      </div>
    </div>
  );
}

function OperationalStatusFooter() {
  return (
    <div className="absolute bg-[#0c0e16] content-stretch flex h-[56px] items-center justify-between left-0 pt-px px-[32px] right-0 top-[968px]" data-name="Operational Status Footer">
      <div aria-hidden className="absolute border-[#434655] border-solid border-t inset-0 pointer-events-none" />
      <Container />
      <Container10 />
    </div>
  );
}

function Heading1() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Heading 2">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#f8fafc] text-[18px] whitespace-nowrap">
        <p className="leading-[28px]">Crime Intelligence Map</p>
      </div>
    </div>
  );
}

function Container16() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[12px] whitespace-nowrap">
        <p className="leading-[16px] mb-0">Real-time tactical situational awareness and jurisdictional</p>
        <p className="leading-[16px]">coverage.</p>
      </div>
    </div>
  );
}

function Container15() {
  return (
    <div className="relative shrink-0 w-[324.13px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Heading1 />
        <Container16 />
      </div>
    </div>
  );
}

function Container19() {
  return (
    <div className="flex-[1_0_0] min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start overflow-clip relative rounded-[inherit] size-full">
        <div className="[word-break:break-word] flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#6b7280] text-[14px] w-full">
          <p className="leading-[normal]">Search coordinates, FIRs, or units...</p>
        </div>
      </div>
    </div>
  );
}

function Input() {
  return (
    <div className="bg-[#191b23] relative rounded-[9999px] shrink-0 w-[320px]" data-name="Input">
      <div className="content-stretch flex items-start justify-center overflow-clip pb-[11px] pl-[41px] pr-[17px] pt-[10px] relative rounded-[inherit] size-full">
        <Container19 />
      </div>
      <div aria-hidden className="absolute border border-[#434655] border-solid inset-0 pointer-events-none rounded-[9999px]" />
    </div>
  );
}

function Container21() {
  return (
    <div className="relative shrink-0 size-[10.5px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10.5 10.5">
        <g id="Container">
          <path d={svgPaths.p210dd580} fill="var(--fill-0, #94A3B8)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Container20() {
  return (
    <div className="absolute bottom-0 content-stretch flex items-center left-[12px] top-0" data-name="Container">
      <Container21 />
    </div>
  );
}

function Container18() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <Input />
      <Container20 />
    </div>
  );
}

function Container22() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pr-[10.34px] relative size-full">
        <div className="[word-break:break-word] flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#22c55e] text-[10px] tracking-[1px] uppercase whitespace-nowrap">
          <p className="leading-[15px] mb-0">MODEL V4.2</p>
          <p className="leading-[15px]">ONLINE</p>
        </div>
      </div>
    </div>
  );
}

function OverlayBorder() {
  return (
    <div className="bg-[rgba(34,197,94,0.1)] content-stretch flex gap-[8px] items-center px-[13px] py-[5px] relative rounded-[4px] shrink-0" data-name="Overlay+Border">
      <div aria-hidden className="absolute border border-[rgba(34,197,94,0.2)] border-solid inset-0 pointer-events-none rounded-[4px]" />
      <div className="bg-[#22c55e] h-[6px] relative rounded-[9999px] shrink-0 w-[4.16px]" data-name="Background" />
      <Container22 />
    </div>
  );
}

function Container24() {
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

function Button() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center pb-[14px] pt-[8px] px-[8px] relative rounded-[9999px] shrink-0" data-name="Button">
      <Container24 />
    </div>
  );
}

function Container25() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Container">
          <path d={svgPaths.p2816f2c0} fill="var(--fill-0, #C3C6D7)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Button1() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center pb-[14px] pt-[8px] px-[8px] relative rounded-[9999px] shrink-0" data-name="Button">
      <Container25 />
    </div>
  );
}

function Container23() {
  return (
    <div className="content-stretch flex gap-[7.99px] items-center relative shrink-0" data-name="Container">
      <Button />
      <Button1 />
    </div>
  );
}

function Container17() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[24px] items-center relative size-full">
        <Container18 />
        <OverlayBorder />
        <Container23 />
      </div>
    </div>
  );
}

function HeaderTopAppBar() {
  return (
    <div className="absolute bg-[#11131b] content-stretch drop-shadow-[0px_1px_1px_rgba(0,0,0,0.05)] flex h-[72px] items-center justify-between left-0 pb-px px-[32px] right-0 top-0" data-name="Header - Top App Bar">
      <div aria-hidden className="absolute border-[#434655] border-b border-solid inset-0 pointer-events-none" />
      <Container15 />
      <Container17 />
    </div>
  );
}

function Container27() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#7c3aed] text-[9px] tracking-[0.9px] uppercase whitespace-nowrap">
        <p className="leading-[13.5px]">ACTIVE INVESTIGATION ZONE</p>
      </div>
    </div>
  );
}

function Container28() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['JetBrains_Mono:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[8px] text-[rgba(124,58,237,0.6)] whitespace-nowrap">
        <p className="leading-[12px]">RAD: 2.5KM</p>
      </div>
    </div>
  );
}

function Container26() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center relative size-full">
        <Container27 />
        <Container28 />
      </div>
    </div>
  );
}

function AiHotspot() {
  return (
    <div className="absolute bg-[rgba(124,58,237,0.1)] content-stretch flex inset-[35%_24.03%_43.57%_45%] items-center justify-center p-px rounded-[9999px]" data-name="AI Hotspot">
      <div aria-hidden className="absolute border border-[rgba(124,58,237,0.3)] border-solid inset-0 pointer-events-none rounded-[9999px]" />
      <Container26 />
    </div>
  );
}

function Container29() {
  return (
    <div className="h-[9.333px] relative shrink-0 w-[11.667px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11.6667 9.33333">
        <g id="Container">
          <path d={svgPaths.p37657300} fill="var(--fill-0, #C3C6D7)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function BackgroundBorder() {
  return (
    <div className="bg-[#1e293b] content-stretch flex items-center justify-center p-px relative rounded-[9999px] shrink-0 size-[28px]" data-name="Background+Border">
      <div aria-hidden className="absolute border border-[#434655] border-solid inset-0 pointer-events-none rounded-[9999px]" />
      <div className="absolute bg-[rgba(255,255,255,0)] left-0 rounded-[9999px] shadow-[0px_10px_15px_-3px_rgba(0,0,0,0.1),0px_4px_6px_-4px_rgba(0,0,0,0.1)] size-[28px] top-0" data-name="Overlay+Shadow" />
      <Container29 />
    </div>
  );
}

function CctvLocation() {
  return (
    <div className="absolute content-stretch flex flex-col inset-[42%_47.49%_54.88%_48%] items-start" data-name="CCTV Location">
      <BackgroundBorder />
    </div>
  );
}

function Container30() {
  return (
    <div className="h-[11.667px] relative shrink-0 w-[9.333px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9.33333 11.6667">
        <g id="Container">
          <path d={svgPaths.p3c2cad70} fill="var(--fill-0, #002A78)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function BackgroundBorder1() {
  return (
    <div className="bg-[#b4c5ff] content-stretch flex items-center justify-center p-[2px] relative rounded-[9999px] shrink-0 size-[28px]" data-name="Background+Border">
      <div aria-hidden className="absolute border-2 border-[#0c0e16] border-solid inset-0 pointer-events-none rounded-[9999px]" />
      <div className="absolute bg-[rgba(255,255,255,0)] left-0 rounded-[9999px] shadow-[0px_10px_15px_-3px_rgba(0,0,0,0.1),0px_4px_6px_-4px_rgba(0,0,0,0.1)] size-[28px] top-0" data-name="Overlay+Shadow" />
      <Container30 />
    </div>
  );
}

function PatrolUnit() {
  return (
    <div className="absolute content-stretch flex flex-col inset-[58%_54.49%_38.88%_41%] items-start" data-name="Patrol Unit">
      <BackgroundBorder1 />
    </div>
  );
}

function Container31() {
  return (
    <div className="relative shrink-0 size-[13.333px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.3333 13.3333">
        <g id="Container">
          <path d={svgPaths.p4099200} fill="var(--fill-0, white)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function BackgroundBorder2() {
  return (
    <div className="bg-[#282a32] content-stretch flex items-center justify-center p-[2px] relative rounded-[4px] shrink-0 size-[32px]" data-name="Background+Border">
      <div aria-hidden className="absolute border-2 border-[#434655] border-solid inset-0 pointer-events-none rounded-[4px]" />
      <div className="absolute bg-[rgba(255,255,255,0)] left-0 rounded-[4px] shadow-[0px_10px_15px_-3px_rgba(0,0,0,0.1),0px_4px_6px_-4px_rgba(0,0,0,0.1)] size-[32px] top-0" data-name="Overlay+Shadow" />
      <Container31 />
    </div>
  );
}

function PoliceStation() {
  return (
    <div className="absolute content-stretch flex flex-col inset-[30%_34.84%_66.43%_60%] items-start" data-name="Police Station">
      <BackgroundBorder2 />
    </div>
  );
}

function Container32() {
  return (
    <div className="h-[11.667px] relative shrink-0 w-[9.333px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9.33333 11.6667">
        <g id="Container">
          <path d={svgPaths.p8775e00} fill="var(--fill-0, #B4C5FF)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function BackgroundBorder3() {
  return (
    <div className="bg-[#1e293b] content-stretch flex items-center justify-center p-[2px] relative rounded-[9999px] shrink-0 size-[28px]" data-name="Background+Border">
      <div aria-hidden className="absolute border-2 border-[#b4c5ff] border-solid inset-0 pointer-events-none rounded-[9999px]" />
      <div className="absolute bg-[rgba(255,255,255,0)] left-0 rounded-[9999px] shadow-[0px_10px_15px_-3px_rgba(0,0,0,0.1),0px_4px_6px_-4px_rgba(0,0,0,0.1)] size-[28px] top-0" data-name="Overlay+Shadow" />
      <Container32 />
    </div>
  );
}

function OfficerLocation() {
  return (
    <div className="absolute content-stretch flex flex-col inset-[52%_40.48%_44.88%_55%] items-start" data-name="Officer Location">
      <BackgroundBorder3 />
    </div>
  );
}

function OperationalHotspotOrangePulsing() {
  return (
    <div className="absolute content-stretch flex flex-col inset-[48%_65.42%_50.21%_32%] items-start" data-name="Operational Hotspot (Orange Pulsing)">
      <div className="bg-[#f59e0b] opacity-50 relative rounded-[9999px] shrink-0 size-[16px]" data-name="Background" />
      <div className="absolute bg-[#f59e0b] left-0 rounded-[9999px] size-[16px] top-0" data-name="Background+Border">
        <div aria-hidden className="absolute border border-[rgba(255,255,255,0.2)] border-solid inset-0 pointer-events-none rounded-[9999px]" />
      </div>
    </div>
  );
}

function Container33() {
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

function Button2() {
  return (
    <div className="backdrop-blur-[4px] bg-[rgba(30,41,59,0.9)] content-stretch flex gap-[8px] items-center pb-[15.5px] pt-[15px] px-[13px] relative rounded-[9999px] shrink-0" data-name="Button">
      <div aria-hidden className="absolute border border-[#434655] border-solid inset-0 pointer-events-none rounded-[9999px]" />
      <div className="[word-break:break-word] flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#e1e2ed] text-[11px] text-center whitespace-nowrap">
        <p className="leading-[16.5px] mb-0">District:</p>
        <p className="leading-[16.5px]">All</p>
      </div>
      <Container33 />
    </div>
  );
}

function Container34() {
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

function Button3() {
  return (
    <div className="backdrop-blur-[4px] bg-[rgba(30,41,59,0.9)] content-stretch flex gap-[8.18px] items-center pb-[15.5px] pt-[15px] px-[13px] relative rounded-[9999px] shrink-0" data-name="Button">
      <div aria-hidden className="absolute border border-[#434655] border-solid inset-0 pointer-events-none rounded-[9999px]" />
      <div className="[word-break:break-word] flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#e1e2ed] text-[11px] text-center whitespace-nowrap">
        <p className="leading-[16.5px] mb-0">Crime:</p>
        <p className="leading-[16.5px]">Fraud</p>
      </div>
      <Container34 />
    </div>
  );
}

function Container35() {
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

function Button4() {
  return (
    <div className="backdrop-blur-[4px] bg-[rgba(30,41,59,0.9)] content-stretch flex gap-[8px] items-center pb-[15.5px] pt-[15px] px-[13px] relative rounded-[9999px] shrink-0" data-name="Button">
      <div aria-hidden className="absolute border border-[#434655] border-solid inset-0 pointer-events-none rounded-[9999px]" />
      <div className="[word-break:break-word] flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#e1e2ed] text-[11px] text-center whitespace-nowrap">
        <p className="leading-[16.5px] mb-0">Priority:</p>
        <p className="leading-[16.5px]">High</p>
      </div>
      <Container35 />
    </div>
  );
}

function Container36() {
  return (
    <div className="h-[10px] relative shrink-0 w-[9.506px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9.50588 10">
        <g id="Container">
          <path d={svgPaths.p2f2f280} fill="var(--fill-0, #7C3AED)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Button5() {
  return (
    <div className="bg-[rgba(124,58,237,0.1)] content-stretch flex gap-[7.99px] items-center px-[13px] py-[7px] relative rounded-[9999px] shrink-0" data-name="Button">
      <div aria-hidden className="absolute border border-[rgba(124,58,237,0.3)] border-solid inset-0 pointer-events-none rounded-[9999px]" />
      <Container36 />
      <div className="[word-break:break-word] flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#7c3aed] text-[11px] text-center whitespace-nowrap">
        <p className="leading-[16.5px] mb-0">AI</p>
        <p className="leading-[16.5px] mb-0">Confidence:</p>
        <p className="leading-[16.5px]">{`>90%`}</p>
      </div>
    </div>
  );
}

function MapOverlayFilterChips() {
  return (
    <div className="absolute content-stretch flex gap-[8px] items-start left-[17.3%] right-[17.3%] top-[24px]" data-name="Map Overlay: Filter Chips">
      <Button2 />
      <Button3 />
      <Button4 />
      <div className="bg-[rgba(67,70,85,0.3)] h-[32px] relative shrink-0 w-[0.63px]" data-name="Vertical Divider" />
      <Button5 />
    </div>
  );
}

function Container37() {
  return (
    <div className="relative shrink-0 size-[8.167px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8.16667 8.16667">
        <g id="Container">
          <path d={svgPaths.p10ad69c0} fill="var(--fill-0, #C3C6D7)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Button6() {
  return (
    <div className="relative rounded-[4px] shrink-0" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center justify-center pb-[11px] pt-[9px] px-[8px] relative size-full">
        <Container37 />
      </div>
    </div>
  );
}

function Margin() {
  return (
    <div className="h-px relative shrink-0 w-full" data-name="Margin">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start px-[4px] relative size-full">
        <div className="bg-[#434655] h-px relative shrink-0 w-full" data-name="Horizontal Divider" />
      </div>
    </div>
  );
}

function Container38() {
  return (
    <div className="h-[1.167px] relative shrink-0 w-[8.167px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8.16667 1.16667">
        <g id="Container">
          <path d={svgPaths.p3ab8d800} fill="var(--fill-0, #C3C6D7)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Button7() {
  return (
    <div className="relative rounded-[4px] shrink-0" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center justify-center pb-[11px] pt-[9px] px-[8px] relative size-full">
        <Container38 />
      </div>
    </div>
  );
}

function BackgroundBorder4() {
  return (
    <div className="bg-[rgba(30,41,59,0.95)] relative rounded-[8px] shrink-0 w-full" data-name="Background+Border">
      <div aria-hidden className="absolute border border-[#434655] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="content-stretch flex flex-col items-start p-[5px] relative size-full">
        <div className="absolute bg-[rgba(255,255,255,0)] inset-[0_-0.35px_0.33px_0] rounded-[8px] shadow-[0px_25px_50px_-12px_rgba(0,0,0,0.25)]" data-name="Overlay+Shadow" />
        <Button6 />
        <Margin />
        <Button7 />
      </div>
    </div>
  );
}

function Container39() {
  return (
    <div className="relative shrink-0 size-[11.667px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11.6667 11.6667">
        <g id="Container">
          <path d={svgPaths.p1932b000} fill="var(--fill-0, #C3C6D7)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Button8() {
  return (
    <div className="relative rounded-[4px] shrink-0" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center justify-center pb-[11px] pt-[9px] px-[8px] relative size-full">
        <Container39 />
      </div>
    </div>
  );
}

function Container40() {
  return (
    <div className="h-[11.113px] relative shrink-0 w-[10.5px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10.5 11.1125">
        <g id="Container">
          <path d={svgPaths.p32265800} fill="var(--fill-0, #C3C6D7)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Button9() {
  return (
    <div className="relative rounded-[4px] shrink-0" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center justify-center pb-[11px] pt-[9px] px-[8px] relative size-full">
        <Container40 />
      </div>
    </div>
  );
}

function BackgroundBorder5() {
  return (
    <div className="bg-[rgba(30,41,59,0.95)] relative rounded-[8px] shrink-0 w-full" data-name="Background+Border">
      <div aria-hidden className="absolute border border-[#434655] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="content-stretch flex flex-col items-start p-[5px] relative size-full">
        <div className="absolute bg-[rgba(255,255,255,0)] inset-[0_-0.35px_-0.22px_0] rounded-[8px] shadow-[0px_25px_50px_-12px_rgba(0,0,0,0.25)]" data-name="Overlay+Shadow" />
        <Button8 />
        <Button9 />
      </div>
    </div>
  );
}

function Container41() {
  return (
    <div className="h-[11.667px] relative shrink-0 w-[9.333px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9.33333 11.6667">
        <g id="Container">
          <path d={svgPaths.p9cd7c80} fill="var(--fill-0, #C3C6D7)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Button10() {
  return (
    <div className="relative rounded-[4px] shrink-0" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center justify-center pb-[11px] pt-[9px] px-[8px] relative size-full">
        <Container41 />
      </div>
    </div>
  );
}

function Container42() {
  return (
    <div className="relative shrink-0 size-[10.5px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10.5 10.5">
        <g id="Container">
          <path d={svgPaths.p2b5b6770} fill="var(--fill-0, #C3C6D7)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Button11() {
  return (
    <div className="relative rounded-[4px] shrink-0" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center justify-center pb-[11px] pt-[9px] px-[8px] relative size-full">
        <Container42 />
      </div>
    </div>
  );
}

function BackgroundBorder6() {
  return (
    <div className="bg-[rgba(30,41,59,0.95)] relative rounded-[8px] shrink-0 w-full" data-name="Background+Border">
      <div aria-hidden className="absolute border border-[#434655] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="content-stretch flex flex-col items-start p-[5px] relative size-full">
        <div className="absolute bg-[rgba(255,255,255,0)] inset-[0_-0.35px_0.17px_0] rounded-[8px] shadow-[0px_25px_50px_-12px_rgba(0,0,0,0.25)]" data-name="Overlay+Shadow" />
        <Button10 />
        <Button11 />
      </div>
    </div>
  );
}

function Container43() {
  return (
    <div className="h-[7px] relative shrink-0 w-[11.667px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11.6667 7">
        <g id="Container">
          <path d={svgPaths.p2fbd5280} fill="var(--fill-0, #C3C6D7)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Button12() {
  return (
    <div className="bg-[#1e293b] content-stretch flex flex-col items-center justify-center pb-[12px] pt-[10px] px-[13px] relative rounded-[8px] shrink-0" data-name="Button">
      <div aria-hidden className="absolute border border-[#434655] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="absolute bg-[rgba(255,255,255,0)] inset-[0_-0.35px_0_0] rounded-[8px] shadow-[0px_25px_50px_-12px_rgba(0,0,0,0.25)]" data-name="Button:shadow" />
      <Container43 />
    </div>
  );
}

function Container44() {
  return (
    <div className="h-[10.5px] relative shrink-0 w-[9.333px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9.33333 10.5">
        <g id="Container">
          <path d={svgPaths.p13b07b60} fill="var(--fill-0, #B4C5FF)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Button13() {
  return (
    <div className="bg-[#1e293b] content-stretch flex flex-col items-center justify-center pb-[12px] pt-[10px] px-[13px] relative rounded-[8px] shrink-0" data-name="Button">
      <div aria-hidden className="absolute border border-[#434655] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="absolute bg-[rgba(255,255,255,0)] inset-[0_0.31px_-0.5px_0] rounded-[8px] shadow-[0px_25px_50px_-12px_rgba(0,0,0,0.25)]" data-name="Button:shadow" />
      <Container44 />
    </div>
  );
}

function Container45() {
  return (
    <div className="relative shrink-0 size-[10.5px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10.5 10.5">
        <g id="Container">
          <path d={svgPaths.p230e6200} fill="var(--fill-0, #C3C6D7)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Button14() {
  return (
    <div className="bg-[#1e293b] content-stretch flex flex-col items-center justify-center pb-[12px] pt-[10px] px-[13px] relative rounded-[8px] shrink-0" data-name="Button">
      <div aria-hidden className="absolute border border-[#434655] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="absolute bg-[rgba(255,255,255,0)] inset-[0_-0.52px_-0.5px_0] rounded-[8px] shadow-[0px_25px_50px_-12px_rgba(0,0,0,0.25)]" data-name="Button:shadow" />
      <Container45 />
    </div>
  );
}

function FloatingGisControls() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[8px] items-start right-[24px] top-[24px]" data-name="Floating GIS Controls">
      <BackgroundBorder4 />
      <BackgroundBorder5 />
      <BackgroundBorder6 />
      <Button12 />
      <Button13 />
      <Button14 />
    </div>
  );
}

function Button15() {
  return (
    <div className="bg-[rgba(180,197,255,0.2)] relative rounded-[9999px] shrink-0" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center justify-center px-[12px] py-[4px] relative size-full">
        <div className="[word-break:break-word] flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#b4c5ff] text-[10px] text-center whitespace-nowrap">
          <p className="leading-[15px]">Heatmap: ON</p>
        </div>
      </div>
    </div>
  );
}

function Button16() {
  return (
    <div className="relative rounded-[9999px] shrink-0" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center justify-center px-[12px] py-[4px] relative size-full">
        <div className="[word-break:break-word] flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#c3c6d7] text-[10px] text-center whitespace-nowrap">
          <p className="leading-[15px]">Routes</p>
        </div>
      </div>
    </div>
  );
}

function Button17() {
  return (
    <div className="relative rounded-[9999px] shrink-0" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center justify-center px-[12px] py-[4px] relative size-full">
        <div className="[word-break:break-word] flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#c3c6d7] text-[10px] text-center whitespace-nowrap">
          <p className="leading-[15px]">Infrastructure</p>
        </div>
      </div>
    </div>
  );
}

function BackgroundBorder7() {
  return (
    <div className="bg-[rgba(30,41,59,0.95)] relative rounded-[9999px] self-stretch shrink-0" data-name="Background+Border">
      <div aria-hidden className="absolute border border-[#434655] border-solid inset-0 pointer-events-none rounded-[9999px]" />
      <div className="content-stretch flex gap-[4px] items-start p-[5px] relative size-full">
        <div className="absolute bg-[rgba(255,255,255,0)] inset-[0_0.01px_0_0] rounded-[9999px] shadow-[0px_25px_50px_-12px_rgba(0,0,0,0.25)]" data-name="Overlay+Shadow" />
        <Button15 />
        <Button16 />
        <Button17 />
      </div>
    </div>
  );
}

function BottomOperationalControls() {
  return (
    <div className="absolute bottom-[128px] content-stretch flex h-[33px] items-start left-[24px]" data-name="Bottom Operational Controls">
      <BackgroundBorder7 />
    </div>
  );
}

function Container48() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Container">
          <path d={svgPaths.p19e3b6c0} fill="var(--fill-0, #C3C6D7)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Button18() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center pb-[6px] relative shrink-0" data-name="Button">
      <Container48 />
    </div>
  );
}

function Container49() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['JetBrains_Mono:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#94a3b8] text-[10px] whitespace-nowrap">
        <p className="leading-[15px]">2025-05-12 14:32:05 IST</p>
      </div>
    </div>
  );
}

function Container47() {
  return (
    <div className="content-stretch flex gap-[12px] items-center relative shrink-0" data-name="Container">
      <Button18 />
      <Container49 />
    </div>
  );
}

function Button19() {
  return (
    <div className="bg-[#32343d] content-stretch flex flex-col items-center justify-center px-[8px] py-[2px] relative rounded-[4px] shrink-0" data-name="Button">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#e1e2ed] text-[9px] text-center whitespace-nowrap">
        <p className="leading-[13.5px]">LAST 24H</p>
      </div>
    </div>
  );
}

function Button20() {
  return (
    <div className="bg-[#32343d] content-stretch flex flex-col items-center justify-center px-[8px] py-[2px] relative rounded-[4px] shrink-0" data-name="Button">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#e1e2ed] text-[9px] text-center whitespace-nowrap">
        <p className="leading-[13.5px]">7D</p>
      </div>
    </div>
  );
}

function Button21() {
  return (
    <div className="bg-[#32343d] content-stretch flex flex-col items-center justify-center px-[8px] py-[2px] relative rounded-[4px] shrink-0" data-name="Button">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#e1e2ed] text-[9px] text-center whitespace-nowrap">
        <p className="leading-[13.5px]">30D</p>
      </div>
    </div>
  );
}

function Container50() {
  return (
    <div className="content-stretch flex gap-[8px] items-start relative shrink-0" data-name="Container">
      <Button19 />
      <Button20 />
      <Button21 />
    </div>
  );
}

function Container46() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-between pb-[4px] relative size-full">
        <Container47 />
        <Container50 />
      </div>
    </div>
  );
}

function BackgroundBorder8() {
  return (
    <div className="-translate-y-1/2 absolute bg-white border-2 border-[#b4c5ff] border-solid h-[16px] left-3/4 right-[22.03%] rounded-[9999px] top-1/2" data-name="Background+Border">
      <div className="-translate-y-1/2 absolute bg-[rgba(255,255,255,0)] h-[16px] left-[-2px] right-[-2px] rounded-[9999px] shadow-[0px_10px_15px_-3px_rgba(0,0,0,0.1),0px_4px_6px_-4px_rgba(0,0,0,0.1)] top-1/2" data-name="Overlay+Shadow" />
    </div>
  );
}

function Background() {
  return (
    <div className="bg-[#1d1f27] h-[6px] relative rounded-[9999px] shrink-0 w-full" data-name="Background">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid overflow-clip relative rounded-[inherit] size-full">
        <div className="absolute bg-[#b4c5ff] bottom-0 left-0 right-1/4 top-0" data-name="Background" />
        <BackgroundBorder8 />
      </div>
    </div>
  );
}

function Container52() {
  return (
    <div className="content-stretch flex flex-col items-start relative self-stretch shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['JetBrains_Mono:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#94a3b8] text-[8px] whitespace-nowrap">
        <p className="leading-[12px]">00:00</p>
      </div>
    </div>
  );
}

function Container53() {
  return (
    <div className="content-stretch flex flex-col items-start relative self-stretch shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['JetBrains_Mono:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#94a3b8] text-[8px] whitespace-nowrap">
        <p className="leading-[12px]">06:00</p>
      </div>
    </div>
  );
}

function Container54() {
  return (
    <div className="content-stretch flex flex-col items-start relative self-stretch shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['JetBrains_Mono:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#94a3b8] text-[8px] whitespace-nowrap">
        <p className="leading-[12px]">12:00</p>
      </div>
    </div>
  );
}

function Container55() {
  return (
    <div className="content-stretch flex flex-col items-start relative self-stretch shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['JetBrains_Mono:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#94a3b8] text-[8px] whitespace-nowrap">
        <p className="leading-[12px]">18:00</p>
      </div>
    </div>
  );
}

function Container56() {
  return (
    <div className="content-stretch flex flex-col items-start relative self-stretch shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['JetBrains_Mono:Medium',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#b4c5ff] text-[8px] whitespace-nowrap">
        <p className="leading-[12px]">PRESENT</p>
      </div>
    </div>
  );
}

function Container51() {
  return (
    <div className="h-[12px] relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start justify-between relative size-full">
        <Container52 />
        <Container53 />
        <Container54 />
        <Container55 />
        <Container56 />
      </div>
    </div>
  );
}

function OverlayBorderOverlayBlur() {
  return (
    <div className="backdrop-blur-[4px] bg-[rgba(12,14,22,0.9)] relative rounded-[12px] shrink-0 w-full" data-name="Overlay+Border+OverlayBlur">
      <div aria-hidden className="absolute border border-[#434655] border-solid inset-0 pointer-events-none rounded-[12px]" />
      <div className="content-stretch flex flex-col gap-[4px] items-start p-[17px] relative size-full">
        <div className="absolute bg-[rgba(255,255,255,0)] inset-0 rounded-[12px] shadow-[0px_25px_50px_-12px_rgba(0,0,0,0.25)]" data-name="Overlay+Shadow" />
        <Container46 />
        <Background />
        <Container51 />
      </div>
    </div>
  );
}

function TimelinePlayback() {
  return (
    <div className="absolute bottom-[24px] content-stretch flex flex-col items-start left-[24px] right-[24px]" data-name="Timeline Playback">
      <OverlayBorderOverlayBlur />
    </div>
  );
}

function MapCanvas() {
  return (
    <div className="bg-[#020817] flex-[1_0_0] h-full min-w-px overflow-clip relative" data-name="Map Canvas">
      <div aria-hidden className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 overflow-hidden">
          <img alt="" className="absolute h-full left-[-82.6%] max-w-none top-0 w-[265.21%]" src={imgMapCanvas} />
        </div>
        <div className="absolute bg-white inset-0 mix-blend-saturation" />
      </div>
      <AiHotspot />
      <CctvLocation />
      <PatrolUnit />
      <PoliceStation />
      <OfficerLocation />
      <OperationalHotspotOrangePulsing />
      <MapOverlayFilterChips />
      <FloatingGisControls />
      <BottomOperationalControls />
      <TimelinePlayback />
    </div>
  );
}

function Container58() {
  return (
    <div className="h-[11.667px] relative shrink-0 w-[11.09px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11.0902 11.6667">
        <g id="Container">
          <path d={svgPaths.p178cf2c0} fill="var(--fill-0, #7C3AED)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Heading2() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Heading 3">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[11px] tracking-[1.1px] uppercase whitespace-nowrap">
        <p className="leading-[16.5px]">SPATIAL INTELLIGENCE</p>
      </div>
    </div>
  );
}

function Container57() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[8px] items-center relative size-full">
        <Container58 />
        <Heading2 />
      </div>
    </div>
  );
}

function Container59() {
  return (
    <div className="relative shrink-0 size-[10.5px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10.5 10.5">
        <g id="Container">
          <path d={svgPaths.p19992a40} fill="var(--fill-0, #94A3B8)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Button22() {
  return (
    <div className="relative shrink-0" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center justify-center pb-px relative size-full">
        <Container59 />
      </div>
    </div>
  );
}

function BackgroundHorizontalBorder() {
  return (
    <div className="bg-[#191b23] relative shrink-0 w-full" data-name="Background+HorizontalBorder">
      <div aria-hidden className="absolute border-[#434655] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-between pb-[25px] pt-[24px] px-[24px] relative size-full">
          <Container57 />
          <Button22 />
        </div>
      </div>
    </div>
  );
}

function Heading3() {
  return (
    <div className="content-stretch flex flex-col items-start pb-[0.75px] relative shrink-0 w-full" data-name="Heading 4">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#e1e2ed] text-[18px] whitespace-nowrap">
        <p className="leading-[22.5px] mb-0">Cyber Fraud Syndicate</p>
        <p className="leading-[22.5px]">Node</p>
      </div>
    </div>
  );
}

function Container63() {
  return (
    <div className="content-stretch flex flex-col items-start pt-[2.7px] relative shrink-0 w-full" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[10px] uppercase whitespace-nowrap">
        <p className="leading-[15px]">WHITEFIELD • SECTOR 12</p>
      </div>
    </div>
  );
}

function Container62() {
  return (
    <div className="content-stretch flex flex-col gap-[1.3px] items-start pt-[7px] relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['JetBrains_Mono:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#b4c5ff] text-[10px] uppercase whitespace-nowrap">
        <p className="leading-[15px]">FIR-2025-1842</p>
      </div>
      <Heading3 />
      <Container63 />
    </div>
  );
}

function Container64() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center relative size-full">
        <div className="[word-break:break-word] flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#7c3aed] text-[8px] text-center whitespace-nowrap">
          <p className="leading-[12px] mb-0">AI</p>
          <p className="leading-[12px]">CONFIDENCE</p>
        </div>
      </div>
    </div>
  );
}

function Container65() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center relative size-full">
        <div className="[word-break:break-word] flex flex-col font-['JetBrains_Mono:Medium',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#7c3aed] text-[20px] text-center whitespace-nowrap">
          <p className="leading-[28px]">94%</p>
        </div>
      </div>
    </div>
  );
}

function OverlayBorder1() {
  return (
    <div className="bg-[rgba(124,58,237,0.1)] content-stretch flex flex-col items-start min-w-[70px] p-[9px] relative rounded-[4px] shrink-0 w-[70.65px]" data-name="Overlay+Border">
      <div aria-hidden className="absolute border border-[rgba(124,58,237,0.3)] border-solid inset-0 pointer-events-none rounded-[4px]" />
      <Container64 />
      <Container65 />
    </div>
  );
}

function Container61() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="content-stretch flex items-start justify-between relative size-full">
        <Container62 />
        <OverlayBorder1 />
      </div>
    </div>
  );
}

function OverlayBorder2() {
  return (
    <div className="bg-[rgba(239,68,68,0.1)] relative rounded-[4px] self-stretch shrink-0" data-name="Overlay+Border">
      <div aria-hidden className="absolute border border-[rgba(239,68,68,0.3)] border-solid inset-0 pointer-events-none rounded-[4px]" />
      <div className="content-stretch flex flex-col items-start px-[9px] py-[3px] relative size-full">
        <div className="[word-break:break-word] flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#ef4444] text-[9px] tracking-[-0.45px] uppercase whitespace-nowrap">
          <p className="leading-[13.5px]">PRIORITY: CRITICAL</p>
        </div>
      </div>
    </div>
  );
}

function OverlayBorder3() {
  return (
    <div className="bg-[rgba(180,197,255,0.1)] relative rounded-[4px] self-stretch shrink-0" data-name="Overlay+Border">
      <div aria-hidden className="absolute border border-[rgba(180,197,255,0.3)] border-solid inset-0 pointer-events-none rounded-[4px]" />
      <div className="content-stretch flex flex-col items-start px-[9px] py-[3px] relative size-full">
        <div className="[word-break:break-word] flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#b4c5ff] text-[9px] tracking-[-0.45px] uppercase whitespace-nowrap">
          <p className="leading-[13.5px]">STATUS: ACTIVE</p>
        </div>
      </div>
    </div>
  );
}

function Container66() {
  return (
    <div className="content-stretch flex gap-[8px] h-[20px] items-start relative shrink-0 w-full" data-name="Container">
      <OverlayBorder2 />
      <OverlayBorder3 />
    </div>
  );
}

function SelectionDetails() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full" data-name="Selection Details">
      <Container61 />
      <Container66 />
    </div>
  );
}

function Container68() {
  return (
    <div className="relative shrink-0 size-[12.833px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12.8333 12.8333">
        <g id="Container">
          <path d={svgPaths.p6da9c80} fill="var(--fill-0, #7C3AED)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Container69() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#7c3aed] text-[10px] tracking-[1px] uppercase whitespace-nowrap">
        <p className="leading-[15px]">PREDICTIVE INSIGHT</p>
      </div>
    </div>
  );
}

function Container67() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[8px] items-center relative size-full">
        <Container68 />
        <Container69 />
      </div>
    </div>
  );
}

function Container70() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pb-[0.755px] relative size-full">
        <div className="[word-break:break-word] flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#c3c6d7] text-[11px] w-full">
          <p className="leading-[17.88px] mb-0">Node triangulation suggests a shift towards</p>
          <p className="mb-0">
            <span className="[word-break:break-word] font-['Inter:Bold',sans-serif] font-bold leading-[17.88px] not-italic text-[#f8fafc]">Koramangala Hub</span>
            <span className="leading-[17.88px]">{` within 12 hours. Spatial patterns`}</span>
          </p>
          <p className="leading-[17.88px]">match previous interstate digital theft operations.</p>
        </div>
      </div>
    </div>
  );
}

function AiAnalysis() {
  return (
    <div className="bg-[rgba(124,58,237,0.05)] relative rounded-[12px] shrink-0 w-full" data-name="AI Analysis">
      <div aria-hidden className="absolute border border-[rgba(124,58,237,0.2)] border-solid inset-0 pointer-events-none rounded-[12px]" />
      <div className="content-stretch flex flex-col gap-[6.875px] items-start p-[17px] relative size-full">
        <div className="absolute bg-[rgba(255,255,255,0)] inset-0 rounded-[12px] shadow-[0px_0px_15px_-3px_rgba(124,58,237,0.3)]" data-name="AI Analysis:shadow" />
        <Container67 />
        <Container70 />
      </div>
    </div>
  );
}

function Heading4() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Heading 5">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[10px] tracking-[1px] uppercase w-full">
        <p className="leading-[15px]">LINKED CASE IDS</p>
      </div>
    </div>
  );
}

function Container72() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <div className="[word-break:break-word] flex flex-col font-['JetBrains_Mono:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#b4c5ff] text-[10px] whitespace-nowrap">
          <p className="leading-[15px]">KA-2024-0012</p>
        </div>
      </div>
    </div>
  );
}

function Container73() {
  return (
    <div className="relative shrink-0 size-[9px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9 9">
        <g id="Container">
          <path d={svgPaths.p3e959010} fill="var(--fill-0, #94A3B8)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function BackgroundBorder9() {
  return (
    <div className="bg-[#282a32] flex-[1_0_0] min-w-px relative rounded-[4px]" data-name="Background+Border">
      <div aria-hidden className="absolute border border-[#434655] border-solid inset-0 pointer-events-none rounded-[4px]" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between p-[9px] relative size-full">
          <Container72 />
          <Container73 />
        </div>
      </div>
    </div>
  );
}

function Container74() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <div className="[word-break:break-word] flex flex-col font-['JetBrains_Mono:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#b4c5ff] text-[10px] whitespace-nowrap">
          <p className="leading-[15px]">KA-2025-0841</p>
        </div>
      </div>
    </div>
  );
}

function Container75() {
  return (
    <div className="relative shrink-0 size-[9px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9 9">
        <g id="Container">
          <path d={svgPaths.p3e959010} fill="var(--fill-0, #94A3B8)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function BackgroundBorder10() {
  return (
    <div className="bg-[#282a32] flex-[1_0_0] min-w-px relative rounded-[4px]" data-name="Background+Border">
      <div aria-hidden className="absolute border border-[#434655] border-solid inset-0 pointer-events-none rounded-[4px]" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between p-[9px] relative size-full">
          <Container74 />
          <Container75 />
        </div>
      </div>
    </div>
  );
}

function Container71() {
  return (
    <div className="content-stretch flex gap-[8px] items-start justify-center relative shrink-0 w-full" data-name="Container">
      <BackgroundBorder9 />
      <BackgroundBorder10 />
    </div>
  );
}

function LinkedFiRs() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-name="Linked FIRs">
      <Heading4 />
      <Container71 />
    </div>
  );
}

function Heading5() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Heading 5">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[10px] tracking-[1px] uppercase w-full">
        <p className="leading-[15px]">NEARBY SPATIAL EVENTS</p>
      </div>
    </div>
  );
}

function Container78() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#e1e2ed] text-[11px] whitespace-nowrap">
        <p className="leading-[16.5px]">BOLO Alert #12</p>
      </div>
    </div>
  );
}

function Container77() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[8px] items-center relative size-full">
        <div className="bg-[#f59e0b] relative rounded-[9999px] shrink-0 size-[6px]" data-name="Background" />
        <Container78 />
      </div>
    </div>
  );
}

function Container79() {
  return (
    <div className="h-[13.5px] relative shrink-0 w-[27.02px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <div className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-['JetBrains_Mono:Regular',sans-serif] font-normal justify-center leading-[0] left-0 text-[#94a3b8] text-[9px] top-[6px] whitespace-nowrap">
          <p className="leading-[13.5px]">0.4KM</p>
        </div>
      </div>
    </div>
  );
}

function BackgroundBorder11() {
  return (
    <div className="bg-[#191b23] relative rounded-[4px] shrink-0 w-full" data-name="Background+Border">
      <div aria-hidden className="absolute border border-[rgba(0,0,0,0)] border-solid inset-0 pointer-events-none rounded-[4px]" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between p-[9px] relative size-full">
          <Container77 />
          <Container79 />
        </div>
      </div>
    </div>
  );
}

function Container81() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#e1e2ed] text-[11px] whitespace-nowrap">
        <p className="leading-[16.5px]">Patrol Dispatch</p>
      </div>
    </div>
  );
}

function Container80() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[8px] items-center relative size-full">
        <div className="bg-[#b4c5ff] relative rounded-[9999px] shrink-0 size-[6px]" data-name="Background" />
        <Container81 />
      </div>
    </div>
  );
}

function Container82() {
  return (
    <div className="h-[13.5px] relative shrink-0 w-[27.02px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <div className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-['JetBrains_Mono:Regular',sans-serif] font-normal justify-center leading-[0] left-0 text-[#94a3b8] text-[9px] top-[6px] whitespace-nowrap">
          <p className="leading-[13.5px]">1.2KM</p>
        </div>
      </div>
    </div>
  );
}

function BackgroundBorder12() {
  return (
    <div className="bg-[#191b23] relative rounded-[4px] shrink-0 w-full" data-name="Background+Border">
      <div aria-hidden className="absolute border border-[rgba(0,0,0,0)] border-solid inset-0 pointer-events-none rounded-[4px]" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between p-[9px] relative size-full">
          <Container80 />
          <Container82 />
        </div>
      </div>
    </div>
  );
}

function Container76() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-full" data-name="Container">
      <BackgroundBorder11 />
      <BackgroundBorder12 />
    </div>
  );
}

function NearbyIncidents() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-name="Nearby Incidents">
      <Heading5 />
      <Container76 />
    </div>
  );
}

function Container83() {
  return (
    <div className="h-[9.333px] relative shrink-0 w-[12.542px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12.5417 9.33333">
        <g id="Container">
          <path d={svgPaths.p34cdd340} fill="var(--fill-0, #002A78)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Button23() {
  return (
    <div className="bg-[#b4c5ff] content-stretch flex gap-[7.99px] items-center justify-center py-[10px] relative rounded-[4px] shrink-0 w-full" data-name="Button">
      <Container83 />
      <div className="[word-break:break-word] flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#002a78] text-[12px] text-center whitespace-nowrap">
        <p className="leading-[18px]">Open Case File</p>
      </div>
    </div>
  );
}

function Container84() {
  return (
    <div className="h-[11.708px] relative shrink-0 w-[11.694px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11.6939 11.7078">
        <g id="Container">
          <path d={svgPaths.p17f78f00} fill="var(--fill-0, #7C3AED)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Button24() {
  return (
    <div className="bg-[rgba(124,58,237,0.05)] content-stretch flex gap-[8px] items-center justify-center px-px py-[11px] relative rounded-[4px] shrink-0 w-full" data-name="Button">
      <div aria-hidden className="absolute border border-[rgba(124,58,237,0.4)] border-solid inset-0 pointer-events-none rounded-[4px]" />
      <Container84 />
      <div className="[word-break:break-word] flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#7c3aed] text-[12px] text-center whitespace-nowrap">
        <p className="leading-[18px]">Run AI Investigation</p>
      </div>
    </div>
  );
}

function Container85() {
  return (
    <div className="h-[11.667px] relative shrink-0 w-[10.5px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10.5 11.6667">
        <g id="Container">
          <path d={svgPaths.p313c6040} fill="var(--fill-0, #E1E2ED)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Button25() {
  return (
    <div className="bg-[#1e293b] content-stretch flex gap-[7.99px] items-center justify-center px-px py-[11px] relative rounded-[4px] shrink-0 w-full" data-name="Button">
      <div aria-hidden className="absolute border border-[#434655] border-solid inset-0 pointer-events-none rounded-[4px]" />
      <Container85 />
      <div className="[word-break:break-word] flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#e1e2ed] text-[11px] text-center whitespace-nowrap">
        <p className="leading-[16.5px]">Dispatch Alert to Jurisdiction</p>
      </div>
    </div>
  );
}

function RecommendedActions() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start pt-[16px] relative shrink-0 w-full" data-name="Recommended Actions">
      <Button23 />
      <Button24 />
      <Button25 />
    </div>
  );
}

function Container60() {
  return (
    <div className="flex-[1_0_0] min-h-px relative w-full" data-name="Container">
      <div className="overflow-auto rounded-[inherit] size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[32px] items-start p-[24px] relative size-full">
          <SelectionDetails />
          <AiAnalysis />
          <LinkedFiRs />
          <NearbyIncidents />
          <RecommendedActions />
        </div>
      </div>
    </div>
  );
}

function AsideRightIntelligencePanel() {
  return (
    <div className="bg-[#1d1f27] content-stretch flex flex-col h-full items-start pl-px relative shrink-0 w-[380px]" data-name="Aside - Right Intelligence Panel">
      <div aria-hidden className="absolute border-[#434655] border-l border-solid inset-0 pointer-events-none" />
      <BackgroundHorizontalBorder />
      <Container60 />
    </div>
  );
}

function MapWorkspace() {
  return (
    <div className="absolute content-stretch flex inset-[72px_0_56px_0] items-start overflow-clip" data-name="Map Workspace">
      <MapCanvas />
      <AsideRightIntelligencePanel />
    </div>
  );
}

function MainContentArea() {
  return (
    <div className="flex-[1_0_0] h-full min-w-px relative" data-name="Main Content Area">
      <OperationalStatusFooter />
      <HeaderTopAppBar />
      <MapWorkspace />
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

function Container87() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[12px] tracking-[1.2px] uppercase w-full">
        <p className="leading-[16px]">COMMAND CENTER</p>
      </div>
    </div>
  );
}

function Container86() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[4px] items-start px-[24px] py-[32px] relative size-full">
        <Heading />
        <Container87 />
      </div>
    </div>
  );
}

function Container88() {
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

function Container89() {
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
    <div className="relative shrink-0 w-full" data-name="Link">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[16px] items-center px-[24px] py-[12px] relative size-full">
          <Container88 />
          <Container89 />
        </div>
      </div>
    </div>
  );
}

function Container90() {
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

function Container91() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#c3c6d7] text-[16px] whitespace-nowrap">
        <p className="leading-[24px]">AI Investigation</p>
      </div>
    </div>
  );
}

function Link1() {
  return (
    <div className="relative shrink-0 w-full" data-name="Link">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[16px] items-center px-[24px] py-[12px] relative size-full">
          <Container90 />
          <Container91 />
        </div>
      </div>
    </div>
  );
}

function Container92() {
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

function Container93() {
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
    <div className="relative shrink-0 w-full" data-name="Link">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[16px] items-center px-[24px] py-[12px] relative size-full">
          <Container92 />
          <Container93 />
        </div>
      </div>
    </div>
  );
}

function Container94() {
  return (
    <div className="relative shrink-0 size-[18px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
        <g id="Container">
          <path d={svgPaths.p1f25e00} fill="var(--fill-0, #B4C5FF)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Container95() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <div className="[word-break:break-word] flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#b4c5ff] text-[16px] whitespace-nowrap">
          <p className="leading-[24px]">Crime Map</p>
        </div>
      </div>
    </div>
  );
}

function Link3() {
  return (
    <div className="bg-[rgba(180,197,255,0.08)] relative shrink-0 w-full" data-name="Link">
      <div aria-hidden className="absolute border-[#b4c5ff] border-r-3 border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[16px] items-center pl-[24px] pr-[27px] py-[12px] relative size-full">
          <Container94 />
          <Container95 />
        </div>
      </div>
    </div>
  );
}

function Container96() {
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

function Container97() {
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
    <div className="relative shrink-0 w-full" data-name="Link">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[16px] items-center px-[24px] py-[12px] relative size-full">
          <Container96 />
          <Container97 />
        </div>
      </div>
    </div>
  );
}

function Container98() {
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

function Container99() {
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
    <div className="relative shrink-0 w-full" data-name="Link">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[16px] items-center px-[24px] py-[12px] relative size-full">
          <Container98 />
          <Container99 />
        </div>
      </div>
    </div>
  );
}

function Container100() {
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

function Container101() {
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
    <div className="relative shrink-0 w-full" data-name="Link">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[16px] items-center px-[24px] py-[12px] relative size-full">
          <Container100 />
          <Container101 />
        </div>
      </div>
    </div>
  );
}

function Nav() {
  return (
    <div className="flex-[1_0_0] min-h-px relative w-full" data-name="Nav">
      <div className="overflow-auto rounded-[inherit] size-full">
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
    </div>
  );
}

function Container102() {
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

function Container103() {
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
    <div className="relative shrink-0 w-full" data-name="Link">
      <div className="flex flex-row items-center size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[16px] items-center px-[24px] py-[12px] relative size-full">
          <Container102 />
          <Container103 />
        </div>
      </div>
    </div>
  );
}

function Background1() {
  return (
    <div className="bg-[#2563eb] content-stretch flex h-[40px] items-center justify-center pb-[12.5px] pt-[11.5px] relative rounded-[4px] shrink-0 w-[35.81px]" data-name="Background">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[12px] text-center text-white whitespace-nowrap">
        <p className="leading-[16px]">VS</p>
      </div>
    </div>
  );
}

function Container106() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#f8fafc] text-[16px] whitespace-nowrap">
        <p className="leading-[24px] mb-0">Insp. Vikram</p>
        <p className="leading-[24px]">Singh</p>
      </div>
    </div>
  );
}

function Container107() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[12px] whitespace-nowrap">
        <p className="leading-[16px]">Badge #9421 • CMD</p>
      </div>
    </div>
  );
}

function Container105() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[116.44px]" data-name="Container">
      <Container106 />
      <Container107 />
    </div>
  );
}

function Container104() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-row items-center size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[16px] items-center px-[24px] relative size-full">
          <Background1 />
          <Container105 />
        </div>
      </div>
    </div>
  );
}

function Container108() {
  return (
    <div className="h-[10px] relative shrink-0 w-[10.05px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10.05 10">
        <g id="Container">
          <path d={svgPaths.p20b1ad80} fill="var(--fill-0, #C3C6D7)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Container109() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#c3c6d7] text-[12px] whitespace-nowrap">
        <p className="leading-[16px]">System Configuration</p>
      </div>
    </div>
  );
}

function Link8() {
  return (
    <div className="relative shrink-0 w-full" data-name="Link">
      <div className="flex flex-row items-center size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[16px] items-center pb-[8px] pt-[24px] px-[24px] relative size-full">
          <Container108 />
          <Container109 />
        </div>
      </div>
    </div>
  );
}

function HorizontalBorder() {
  return (
    <div className="relative shrink-0 w-full" data-name="HorizontalBorder">
      <div aria-hidden className="absolute border-[#434655] border-solid border-t inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[8px] items-start pb-[24px] pt-[25px] px-[24px] relative size-full">
        <Link7 />
        <Container104 />
        <Link8 />
      </div>
    </div>
  );
}

function AsideSideNavigationBarStandardized() {
  return (
    <div className="absolute bg-[#0c0e16] content-stretch flex flex-col h-[1024px] items-start justify-between left-0 pr-px top-0 w-[280px]" data-name="Aside - Side Navigation Bar (Standardized)">
      <div aria-hidden className="absolute border-[#434655] border-r border-solid inset-0 pointer-events-none" />
      <Container86 />
      <Nav />
      <HorizontalBorder />
    </div>
  );
}

export default function SentinelAiCrimeIntelligenceMapOperationalHub() {
  return (
    <div className="content-stretch flex items-start justify-center pl-[280px] relative size-full" style={{ backgroundImage: "linear-gradient(90deg, rgb(12, 14, 22) 0%, rgb(12, 14, 22) 100%), linear-gradient(90deg, rgb(255, 255, 255) 0%, rgb(255, 255, 255) 100%)" }} data-name="SentinelAI - Crime Intelligence Map (Operational Hub)">
      <MainContentArea />
      <AsideSideNavigationBarStandardized />
    </div>
  );
}