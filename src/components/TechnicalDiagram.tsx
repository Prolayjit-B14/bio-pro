interface TechnicalDiagramProps {
  type?: string;
  title: string;
  accentColor?: string;
}

export function TechnicalDiagram({
  type = 'rtl',
  title,
  accentColor = '#2563EB',
}: TechnicalDiagramProps) {
  if (type === 'pcb') {
    return (
      <div
        className="w-full h-full bg-[#0C1220] flex flex-col justify-between p-5 text-slate-200 select-none"
        role="img"
        aria-label={`PCB schematic diagram for ${title}`}
      >
        <div className="flex items-center justify-between text-[11px] font-technical text-slate-400">
          <span>4-LAYER MIXED SIGNAL</span>
          <span>90Ω DIFF PAIR</span>
        </div>
        <svg viewBox="0 0 320 140" className="w-full h-28 my-2" fill="none">
          <rect x="118" y="34" width="84" height="72" rx="4" stroke={accentColor} strokeWidth="1.5" fill="#131D33" />
          <text x="160" y="74" textAnchor="middle" fill="#E2E8F0" fontSize="11" fontFamily="JetBrains Mono, monospace">
            STM32F4
          </text>
          {[46, 58, 70, 82, 94].map((y, idx) => (
            <g key={y}>
              <path d={`M 20 ${y} H 76 L 94 ${y - (idx % 2 === 0 ? 4 : -4)} H 118`} stroke="#38BDF8" strokeWidth="1.2" opacity="0.7" />
              <circle cx="20" cy={y} r="3" fill="#0C1220" stroke="#38BDF8" strokeWidth="1.2" />
              <path d={`M 202 ${y} H 244 L 264 ${y + (idx % 2 === 0 ? 4 : -4)} H 300`} stroke={accentColor} strokeWidth="1.2" opacity="0.85" />
              <circle cx="300" cy={y + (idx % 2 === 0 ? 4 : -4)} r="3" fill="#0C1220" stroke={accentColor} strokeWidth="1.2" />
            </g>
          ))}
        </svg>
        <div className="flex items-center justify-between text-[11px] font-technical text-slate-400">
          <span>KICAD 8 · REV 2.1</span>
          <span>0 DRC VIOLATIONS</span>
        </div>
      </div>
    );
  }

  if (type === 'vlsi') {
    return (
      <div
        className="w-full h-full bg-[#0F172A] flex flex-col justify-between p-5 text-slate-200 select-none"
        role="img"
        aria-label={`CMOS SRAM transistor schematic for ${title}`}
      >
        <div className="flex items-center justify-between text-[11px] font-technical text-slate-400">
          <span>45NM CMOS · 6T/8T</span>
          <span>VDD 0.75V</span>
        </div>
        <svg viewBox="0 0 320 140" className="w-full h-28 my-2" fill="none">
          <line x1="30" y1="22" x2="290" y2="22" stroke="#64748B" strokeWidth="1" strokeDasharray="4 4" />
          <line x1="30" y1="118" x2="290" y2="118" stroke="#64748B" strokeWidth="1" strokeDasharray="4 4" />
          <rect x="70" y="38" width="66" height="64" rx="4" stroke={accentColor} strokeWidth="1.5" fill="#17233B" />
          <rect x="184" y="38" width="66" height="64" rx="4" stroke="#10B981" strokeWidth="1.5" fill="#132A2E" />
          <path d="M 136 58 H 184 M 136 82 H 184" stroke="#E2E8F0" strokeWidth="1.4" />
          <path d="M 30 70 H 70 M 250 70 H 290" stroke="#38BDF8" strokeWidth="1.4" />
          <text x="103" y="74" textAnchor="middle" fill="#E2E8F0" fontSize="10" fontFamily="JetBrains Mono, monospace">INV_L</text>
          <text x="217" y="74" textAnchor="middle" fill="#E2E8F0" fontSize="10" fontFamily="JetBrains Mono, monospace">INV_R</text>
          <text x="48" y="64" fill="#38BDF8" fontSize="9" fontFamily="JetBrains Mono, monospace">BL</text>
          <text x="266" y="64" fill="#38BDF8" fontSize="9" fontFamily="JetBrains Mono, monospace">BLB</text>
        </svg>
        <div className="flex items-center justify-between text-[11px] font-technical text-slate-400">
          <span>SNM MONTE CARLO</span>
          <span>-24% LEAKAGE</span>
        </div>
      </div>
    );
  }

  if (type === 'ai') {
    return (
      <div
        className="w-full h-full bg-[#111827] flex flex-col justify-between p-5 text-slate-200 select-none"
        role="img"
        aria-label={`Edge neural network quantization graph for ${title}`}
      >
        <div className="flex items-center justify-between text-[11px] font-technical text-slate-400">
          <span>INT8 TINYML PIPELINE</span>
          <span>210 KB FLASH</span>
        </div>
        <svg viewBox="0 0 320 140" className="w-full h-28 my-2" fill="none">
          {[55, 130, 205, 270].map((x, layerIdx) => {
            const ys = layerIdx === 0 ? [35, 70, 105] : layerIdx === 3 ? [50, 90] : [28, 56, 84, 112];
            return (
              <g key={x}>
                {ys.map((y) => (
                  <circle
                    key={`${x}-${y}`}
                    cx={x}
                    cy={y}
                    r="6"
                    fill="#1E293B"
                    stroke={layerIdx === 3 ? '#10B981' : accentColor}
                    strokeWidth="1.5"
                  />
                ))}
              </g>
            );
          })}
          {[35, 70, 105].map((y1) =>
            [28, 56, 84, 112].map((y2) => (
              <line key={`a-${y1}-${y2}`} x1="61" y1={y1} x2="124" y2={y2} stroke="#475569" strokeWidth="0.8" opacity="0.5" />
            ))
          )}
          {[28, 56, 84, 112].map((y1) =>
            [28, 56, 84, 112].map((y2) => (
              <line key={`b-${y1}-${y2}`} x1="136" y1={y1} x2="199" y2={y2} stroke="#475569" strokeWidth="0.8" opacity="0.45" />
            ))
          )}
          {[28, 56, 84, 112].map((y1) =>
            [50, 90].map((y2) => (
              <line key={`c-${y1}-${y2}`} x1="211" y1={y1} x2="264" y2={y2} stroke="#38BDF8" strokeWidth="0.9" opacity="0.55" />
            ))
          )}
        </svg>
        <div className="flex items-center justify-between text-[11px] font-technical text-slate-400">
          <span>TFLITE MICRO · EDGE MCU</span>
          <span>93.4% ACCURACY</span>
        </div>
      </div>
    );
  }

  // Default RTL / Verilog pipeline waveform
  return (
    <div
      className="w-full h-full bg-[#0B1120] flex flex-col justify-between p-5 text-slate-200 select-none"
      role="img"
      aria-label={`Verilog RTL timing waveform for ${title}`}
    >
      <div className="flex items-center justify-between text-[11px] font-technical text-slate-400">
        <span>RV32I 5-STAGE PIPELINE</span>
        <span>ARTIX-7 · 112 MHZ</span>
      </div>
      <svg viewBox="0 0 320 130" className="w-full h-28 my-2" fill="none">
        {/* CLK */}
        <text x="6" y="28" fill="#94A3B8" fontSize="9" fontFamily="JetBrains Mono, monospace">CLK</text>
        <path
          d="M 42 32 H 60 V 14 H 78 V 32 H 96 V 14 H 114 V 32 H 132 V 14 H 150 V 32 H 168 V 14 H 186 V 32 H 204 V 14 H 222 V 32 H 240 V 14 H 258 V 32 H 276 V 14 H 294 V 32 H 310"
          stroke="#38BDF8"
          strokeWidth="1.4"
        />
        {/* STAGE BUS */}
        <text x="6" y="72" fill="#94A3B8" fontSize="9" fontFamily="JetBrains Mono, monospace">PIPE</text>
        {['IF', 'ID', 'EX', 'MEM', 'WB'].map((stage, i) => {
          const x = 44 + i * 52;
          return (
            <g key={stage}>
              <polygon
                points={`${x},68 ${x + 6},56 ${x + 44},56 ${x + 50},68 ${x + 44},80 ${x + 6},80`}
                fill="#16233E"
                stroke={accentColor}
                strokeWidth="1.3"
              />
              <text
                x={x + 25}
                y="72"
                textAnchor="middle"
                fill="#F1F5F9"
                fontSize="9.5"
                fontFamily="JetBrains Mono, monospace"
              >
                {stage}
              </text>
            </g>
          );
        })}
        {/* FWD */}
        <text x="6" y="112" fill="#94A3B8" fontSize="9" fontFamily="JetBrains Mono, monospace">FWD</text>
        <path d="M 42 114 H 150 V 98 H 222 V 114 H 310" stroke="#10B981" strokeWidth="1.5" />
      </svg>
      <div className="flex items-center justify-between text-[11px] font-technical text-slate-400">
        <span>VERILOG HDL · VIVADO</span>
        <span>0 TIMING VIOLATIONS</span>
      </div>
    </div>
  );
}
