/**
 * Accurate SVG economics diagrams for Edexcel A Level.
 * All diagrams drawn to spec — no AI images, no external dependencies.
 */

const AMBER   = '#f59e0b';
const GREEN   = '#10b981';
const RED     = '#ef4444';
const BLUE    = '#3b82f6';
const PURPLE  = '#8b5cf6';
const ZINC    = '#71717a';
const WHITE   = '#f4f4f5';
const GRID    = '#27272a';
const BG      = '#09090b';

interface DiagramProps { width?: number; height?: number; className?: string }

// ─── AD / AS ─────────────────────────────────────────────────────────────────
export function ADASdiagram({ width = 480, height = 380, className = '' }: DiagramProps) {
  const W = width; const H = height;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className={`w-full ${className}`} style={{ background: BG }}>
      {/* Axes */}
      <line x1={60} y1={20} x2={60} y2={H-50} stroke={WHITE} strokeWidth={1.5}/>
      <line x1={60} y1={H-50} x2={W-20} y2={H-50} stroke={WHITE} strokeWidth={1.5}/>
      <text x={30} y={H/2} fill={WHITE} fontSize={11} transform={`rotate(-90,30,${H/2})`} textAnchor="middle">Price Level</text>
      <text x={W/2} y={H-15} fill={WHITE} fontSize={11} textAnchor="middle">Real GDP (Y)</text>

      {/* LRAS — vertical */}
      <line x1={300} y1={30} x2={300} y2={H-50} stroke={GREEN} strokeWidth={2} strokeDasharray="6,3"/>
      <text x={305} y={45} fill={GREEN} fontSize={11}>LRAS</text>

      {/* SRAS — upward sloping */}
      <path d={`M 80 ${H-80} Q 200 ${H-120} 380 80`} fill="none" stroke={AMBER} strokeWidth={2}/>
      <text x={360} y={75} fill={AMBER} fontSize={11}>SRAS</text>

      {/* AD — downward sloping */}
      <path d={`M 100 80 Q 220 ${H-130} 400 ${H-80}`} fill="none" stroke={BLUE} strokeWidth={2}/>
      <text x={380} y={H-70} fill={BLUE} fontSize={11}>AD</text>

      {/* Equilibrium */}
      <circle cx={245} cy={210} r={4} fill={WHITE}/>
      <line x1={60} y1={210} x2={245} y2={210} stroke={ZINC} strokeWidth={1} strokeDasharray="4,3"/>
      <line x1={245} y1={210} x2={245} y2={H-50} stroke={ZINC} strokeWidth={1} strokeDasharray="4,3"/>
      <text x={40} y={214} fill={WHITE} fontSize={10} textAnchor="end">P*</text>
      <text x={245} y={H-35} fill={WHITE} fontSize={10} textAnchor="middle">Y*</text>
      <text x={302} y={H-35} fill={GREEN} fontSize={10}>Yfe</text>
    </svg>
  );
}

// ─── SUPPLY & DEMAND ─────────────────────────────────────────────────────────
export function SupplyDemandDiagram({ width = 400, height = 340, className = '' }: DiagramProps) {
  const W = width; const H = height;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className={`w-full ${className}`} style={{ background: BG }}>
      <line x1={50} y1={20} x2={50} y2={H-40} stroke={WHITE} strokeWidth={1.5}/>
      <line x1={50} y1={H-40} x2={W-20} y2={H-40} stroke={WHITE} strokeWidth={1.5}/>
      <text x={20} y={H/2} fill={WHITE} fontSize={11} transform={`rotate(-90,20,${H/2})`} textAnchor="middle">Price (P)</text>
      <text x={W/2} y={H-10} fill={WHITE} fontSize={11} textAnchor="middle">Quantity (Q)</text>

      {/* Demand */}
      <line x1={70} y1={50} x2={W-30} y2={H-60} stroke={BLUE} strokeWidth={2}/>
      <text x={W-28} y={H-55} fill={BLUE} fontSize={11}>D</text>

      {/* Supply */}
      <line x1={70} y1={H-60} x2={W-30} y2={50} stroke={RED} strokeWidth={2}/>
      <text x={W-28} y={55} fill={RED} fontSize={11}>S</text>

      {/* Equilibrium */}
      <circle cx={W/2} cy={H/2-10} r={4} fill={WHITE}/>
      <line x1={50} y1={H/2-10} x2={W/2} y2={H/2-10} stroke={ZINC} strokeWidth={1} strokeDasharray="4,3"/>
      <line x1={W/2} y1={H/2-10} x2={W/2} y2={H-40} stroke={ZINC} strokeWidth={1} strokeDasharray="4,3"/>
      <text x={38} y={H/2-7} fill={WHITE} fontSize={10} textAnchor="end">P*</text>
      <text x={W/2} y={H-25} fill={WHITE} fontSize={10} textAnchor="middle">Q*</text>
    </svg>
  );
}

// ─── MONOPSONY LABOUR MARKET ──────────────────────────────────────────────────
// Critical diagram — referenced in EconplusDal style
export function MonopsonyDiagram({ width = 520, height = 400, className = '' }: DiagramProps) {
  const W = width; const H = height;
  // Key coordinates
  const ox = 60; const oy = H - 55;   // origin

  // MRP line: starts at (ox, 80) ends at (W-40, oy-20)
  const mrpX1 = ox + 20; const mrpY1 = 75;
  const mrpX2 = W - 40;  const mrpY2 = oy - 20;

  // ACL/Supply line: starts at (ox, oy-30) ends at (W-60, 70)
  const aclX1 = ox + 20; const aclY1 = oy - 20;
  const aclX2 = W - 60;  const aclY2 = 80;

  // MCL line: same y-intercept as ACL, steeper (twice the slope)
  const mclX1 = ox + 20; const mclY1 = oy - 20;
  const mclX2 = (W - 60 + ox + 20) / 2;
  const mclY2 = 80;

  // MRP = MCL intersection (monopsony equilibrium)
  // Approximate: Q_mono at x=240, MRP=MCL
  const qMonoX = 240; const qMonoY = 195;

  // Wage W_mono: read from ACL at Q_mono
  const wMonoY = 270;

  // Competitive equilibrium: supply = MRP at x=320
  const qCompX = 320; const qCompY = 145;
  const wCompY = qCompY; // wage = MRP at competitive equilibrium

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className={`w-full ${className}`} style={{ background: BG }}>
      {/* Axes */}
      <line x1={ox} y1={20} x2={ox} y2={oy} stroke={WHITE} strokeWidth={1.5}/>
      <line x1={ox} y1={oy} x2={W-20} y2={oy} stroke={WHITE} strokeWidth={1.5}/>
      <text x={22} y={H/2} fill={WHITE} fontSize={11} transform={`rotate(-90,22,${H/2})`} textAnchor="middle">Wage / Cost / MRP (£)</text>
      <text x={W/2} y={H-12} fill={WHITE} fontSize={11} textAnchor="middle">Quantity of Labour (Q)</text>

      {/* MCL — steeper than ACL, same y-intercept */}
      <line x1={mclX1} y1={mclY1} x2={mclX2} y2={mclY2} stroke={RED} strokeWidth={2.5}/>
      <text x={mclX2 + 4} y={mclY2 - 4} fill={RED} fontSize={12} fontWeight="bold">MCL</text>

      {/* ACL = Labour Supply — upward sloping */}
      <line x1={aclX1} y1={aclY1} x2={aclX2} y2={aclY2} stroke={AMBER} strokeWidth={2.5}/>
      <text x={aclX2 + 4} y={aclY2 - 4} fill={AMBER} fontSize={12} fontWeight="bold">ACL = S</text>

      {/* MRP = Labour Demand — downward sloping */}
      <line x1={mrpX1} y1={mrpY1} x2={mrpX2} y2={mrpY2} stroke={BLUE} strokeWidth={2.5}/>
      <text x={mrpX2 + 4} y={mrpY2} fill={BLUE} fontSize={12} fontWeight="bold">MRP</text>

      {/* Monopsony equilibrium vertical and horizontal */}
      <line x1={qMonoX} y1={qMonoY} x2={qMonoX} y2={oy} stroke={ZINC} strokeWidth={1} strokeDasharray="5,3"/>
      <line x1={ox} y1={wMonoY} x2={qMonoX} y2={wMonoY} stroke={ZINC} strokeWidth={1} strokeDasharray="5,3"/>
      <line x1={ox} y1={qMonoY} x2={qMonoX} y2={qMonoY} stroke={ZINC} strokeWidth={1} strokeDasharray="3,2"/>

      {/* Competitive equilibrium vertical and horizontal */}
      <line x1={qCompX} y1={qCompY} x2={qCompX} y2={oy} stroke={GREEN} strokeWidth={1} strokeDasharray="5,3"/>
      <line x1={ox} y1={wCompY} x2={qCompX} y2={wCompY} stroke={GREEN} strokeWidth={1} strokeDasharray="5,3"/>

      {/* Equilibrium dots */}
      <circle cx={qMonoX} cy={qMonoY} r={5} fill={RED}/>
      <circle cx={qCompX} cy={qCompY} r={5} fill={GREEN}/>
      <circle cx={qMonoX} cy={wMonoY} r={4} fill={AMBER}/>

      {/* Wage labels on y-axis */}
      <text x={ox - 5} y={wCompY + 4} fill={GREEN} fontSize={11} textAnchor="end" fontWeight="bold">W_comp</text>
      <text x={ox - 5} y={wMonoY + 4} fill={AMBER} fontSize={11} textAnchor="end" fontWeight="bold">W_mono</text>
      <text x={ox - 5} y={qMonoY + 4} fill={ZINC} fontSize={10} textAnchor="end">MRP at Q_m</text>

      {/* Quantity labels on x-axis */}
      <text x={qMonoX} y={oy + 16} fill={RED} fontSize={11} textAnchor="middle" fontWeight="bold">Q_mono</text>
      <text x={qCompX} y={oy + 16} fill={GREEN} fontSize={11} textAnchor="middle" fontWeight="bold">Q_comp</text>

      {/* Exploitation gap arrow */}
      <line x1={ox + 8} y1={wMonoY} x2={ox + 8} y2={qMonoY} stroke={PURPLE} strokeWidth={1.5}/>
      <text x={ox + 12} y={(wMonoY + qMonoY) / 2} fill={PURPLE} fontSize={9}>Exploitation</text>

      {/* DWL triangle — shaded */}
      <polygon
        points={`${qMonoX},${qMonoY} ${qCompX},${qCompY} ${qMonoX},${qCompY}`}
        fill={`${RED}33`} stroke={RED} strokeWidth={1}
      />
      <text x={qMonoX + 15} y={(qMonoY + qCompY) / 2} fill={RED} fontSize={9}>DWL</text>

      {/* Title */}
      <text x={W/2} y={22} fill={WHITE} fontSize={13} textAnchor="middle" fontWeight="bold">Monopsony Labour Market</text>

      {/* Key note */}
      <text x={ox + 10} y={H - 2} fill={ZINC} fontSize={9}>Note: MCL lies above ACL because hiring one more worker requires raising wages for ALL workers</text>
    </svg>
  );
}

// ─── NEGATIVE EXTERNALITY (Production) ───────────────────────────────────────
export function NegExternalityDiagram({ width = 440, height = 360, className = '' }: DiagramProps) {
  const W = width; const H = height;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className={`w-full ${className}`} style={{ background: BG }}>
      <line x1={50} y1={20} x2={50} y2={H-40} stroke={WHITE} strokeWidth={1.5}/>
      <line x1={50} y1={H-40} x2={W-20} y2={H-40} stroke={WHITE} strokeWidth={1.5}/>
      <text x={20} y={H/2} fill={WHITE} fontSize={10} transform={`rotate(-90,20,${H/2})`} textAnchor="middle">Cost / Benefit (£)</text>
      <text x={W/2} y={H-10} fill={WHITE} fontSize={10} textAnchor="middle">Quantity (Q)</text>

      {/* MSB = MPB = Demand */}
      <line x1={70} y1={60} x2={W-30} y2={H-60} stroke={BLUE} strokeWidth={2}/>
      <text x={W-28} y={H-55} fill={BLUE} fontSize={10}>MSB = MPB</text>

      {/* MPC — private supply */}
      <line x1={70} y1={H-70} x2={W-30} y2={70} stroke={AMBER} strokeWidth={2}/>
      <text x={W-28} y={75} fill={AMBER} fontSize={10}>MPC (S)</text>

      {/* MSC — above MPC (external cost of pollution) */}
      <line x1={70} y1={H-100} x2={W-30} y2={40} stroke={RED} strokeWidth={2} strokeDasharray="7,3"/>
      <text x={W-28} y={45} fill={RED} fontSize={10}>MSC</text>

      {/* Market equilibrium (MPC = MSB) */}
      const mx = W * 0.6; const my = H * 0.45;
      <circle cx={W * 0.6} cy={H * 0.45} r={4} fill={WHITE}/>
      <line x1={50} y1={H * 0.45} x2={W * 0.6} y2={H * 0.45} stroke={ZINC} strokeWidth={1} strokeDasharray="4,3"/>
      <line x1={W * 0.6} y1={H * 0.45} x2={W * 0.6} y2={H - 40} stroke={ZINC} strokeWidth={1} strokeDasharray="4,3"/>
      <text x={38} y={H * 0.45 + 4} fill={WHITE} fontSize={9} textAnchor="end">P_m</text>
      <text x={W * 0.6} y={H - 25} fill={WHITE} fontSize={9} textAnchor="middle">Q_m</text>

      {/* Social optimum (MSC = MSB) */}
      <circle cx={W * 0.43} cy={H * 0.35} r={4} fill={GREEN}/>
      <line x1={50} y1={H * 0.35} x2={W * 0.43} y2={H * 0.35} stroke={GREEN} strokeWidth={1} strokeDasharray="4,3"/>
      <line x1={W * 0.43} y1={H * 0.35} x2={W * 0.43} y2={H - 40} stroke={GREEN} strokeWidth={1} strokeDasharray="4,3"/>
      <text x={38} y={H * 0.35 + 4} fill={GREEN} fontSize={9} textAnchor="end">P*</text>
      <text x={W * 0.43} y={H - 25} fill={GREEN} fontSize={9} textAnchor="middle">Q*</text>

      {/* DWL triangle */}
      <polygon points={`${W*0.43},${H*0.35} ${W*0.6},${H*0.45} ${W*0.6},${H*0.35}`} fill={`${RED}33`} stroke={RED} strokeWidth={1}/>
      <text x={W*0.52} y={H*0.4} fill={RED} fontSize={9} textAnchor="middle">DWL</text>

      <text x={W/2} y={22} fill={WHITE} fontSize={12} textAnchor="middle" fontWeight="bold">Negative Externality of Production</text>
      <text x={W/2} y={36} fill={ZINC} fontSize={9} textAnchor="middle">Market overproduces at Q_m; social optimum at Q*</text>
    </svg>
  );
}

// ─── POSITIVE EXTERNALITY (Consumption) ──────────────────────────────────────
export function PosExternalityDiagram({ width = 440, height = 360, className = '' }: DiagramProps) {
  const W = width; const H = height;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className={`w-full ${className}`} style={{ background: BG }}>
      <line x1={50} y1={20} x2={50} y2={H-40} stroke={WHITE} strokeWidth={1.5}/>
      <line x1={50} y1={H-40} x2={W-20} y2={H-40} stroke={WHITE} strokeWidth={1.5}/>
      <text x={20} y={H/2} fill={WHITE} fontSize={10} transform={`rotate(-90,20,${H/2})`} textAnchor="middle">Cost / Benefit (£)</text>
      <text x={W/2} y={H-10} fill={WHITE} fontSize={10} textAnchor="middle">Quantity (Q)</text>

      {/* MPC = MSC = Supply */}
      <line x1={70} y1={H-70} x2={W-30} y2={70} stroke={AMBER} strokeWidth={2}/>
      <text x={W-28} y={75} fill={AMBER} fontSize={10}>MSC = MPC</text>

      {/* MPB — private demand */}
      <line x1={70} y1={60} x2={W-30} y2={H-60} stroke={BLUE} strokeWidth={2}/>
      <text x={W-28} y={H-55} fill={BLUE} fontSize={10}>MPB</text>

      {/* MSB — above MPB (external benefit e.g. vaccination herd immunity) */}
      <line x1={70} y1={40} x2={W-30} y2={H-85} stroke={GREEN} strokeWidth={2} strokeDasharray="7,3"/>
      <text x={W-28} y={H-80} fill={GREEN} fontSize={10}>MSB</text>

      {/* Market equilibrium */}
      <circle cx={W * 0.42} cy={H * 0.42} r={4} fill={WHITE}/>
      <line x1={50} y1={H * 0.42} x2={W * 0.42} y2={H * 0.42} stroke={ZINC} strokeWidth={1} strokeDasharray="4,3"/>
      <line x1={W * 0.42} y1={H * 0.42} x2={W * 0.42} y2={H - 40} stroke={ZINC} strokeWidth={1} strokeDasharray="4,3"/>
      <text x={38} y={H * 0.42 + 4} fill={WHITE} fontSize={9} textAnchor="end">P_m</text>
      <text x={W * 0.42} y={H - 25} fill={WHITE} fontSize={9} textAnchor="middle">Q_m</text>

      {/* Social optimum */}
      <circle cx={W * 0.58} cy={H * 0.36} r={4} fill={GREEN}/>
      <line x1={50} y1={H * 0.36} x2={W * 0.58} y2={H * 0.36} stroke={GREEN} strokeWidth={1} strokeDasharray="4,3"/>
      <line x1={W * 0.58} y1={H * 0.36} x2={W * 0.58} y2={H - 40} stroke={GREEN} strokeWidth={1} strokeDasharray="4,3"/>
      <text x={38} y={H * 0.36 + 4} fill={GREEN} fontSize={9} textAnchor="end">P*</text>
      <text x={W * 0.58} y={H - 25} fill={GREEN} fontSize={9} textAnchor="middle">Q*</text>

      {/* DWL */}
      <polygon points={`${W*0.42},${H*0.42} ${W*0.58},${H*0.36} ${W*0.42},${H*0.36}`} fill={`${GREEN}33`} stroke={GREEN} strokeWidth={1}/>
      <text x={W*0.5} y={H*0.38} fill={GREEN} fontSize={9} textAnchor="middle">DWL</text>

      <text x={W/2} y={22} fill={WHITE} fontSize={12} textAnchor="middle" fontWeight="bold">Positive Externality of Consumption</text>
      <text x={W/2} y={36} fill={ZINC} fontSize={9} textAnchor="middle">Market underproduces at Q_m; social optimum at Q*</text>
    </svg>
  );
}

// ─── COMPETITIVE LABOUR MARKET ────────────────────────────────────────────────
export function CompetitiveLabourDiagram({ width = 440, height = 360, className = '' }: DiagramProps) {
  const W = width; const H = height;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className={`w-full ${className}`} style={{ background: BG }}>
      <line x1={50} y1={20} x2={50} y2={H-40} stroke={WHITE} strokeWidth={1.5}/>
      <line x1={50} y1={H-40} x2={W-20} y2={H-40} stroke={WHITE} strokeWidth={1.5}/>
      <text x={20} y={H/2} fill={WHITE} fontSize={10} transform={`rotate(-90,20,${H/2})`} textAnchor="middle">Wage Rate (W)</text>
      <text x={W/2} y={H-10} fill={WHITE} fontSize={10} textAnchor="middle">Quantity of Labour (Q)</text>

      {/* Labour Supply — upward sloping */}
      <line x1={70} y1={H-70} x2={W-30} y2={60} stroke={AMBER} strokeWidth={2}/>
      <text x={W-28} y={65} fill={AMBER} fontSize={11}>S (ACL)</text>

      {/* MRP = Labour Demand — downward sloping */}
      <line x1={70} y1={60} x2={W-30} y2={H-70} stroke={BLUE} strokeWidth={2}/>
      <text x={W-28} y={H-65} fill={BLUE} fontSize={11}>MRP = D</text>

      {/* Equilibrium */}
      <circle cx={W/2} cy={H/2-10} r={5} fill={GREEN}/>
      <line x1={50} y1={H/2-10} x2={W/2} y2={H/2-10} stroke={ZINC} strokeWidth={1} strokeDasharray="4,3"/>
      <line x1={W/2} y1={H/2-10} x2={W/2} y2={H-40} stroke={ZINC} strokeWidth={1} strokeDasharray="4,3"/>
      <text x={38} y={H/2-7} fill={GREEN} fontSize={10} textAnchor="end">W*</text>
      <text x={W/2} y={H-25} fill={GREEN} fontSize={10} textAnchor="middle">L*</text>

      <text x={W/2} y={22} fill={WHITE} fontSize={12} textAnchor="middle" fontWeight="bold">Competitive Labour Market</text>
      <text x={W/2} y={36} fill={ZINC} fontSize={9} textAnchor="middle">W = MRP at equilibrium — no exploitation</text>
    </svg>
  );
}

// ─── MINIMUM WAGE in MONOPSONY ────────────────────────────────────────────────
export function MinWageMonopsonyDiagram({ width = 500, height = 390, className = '' }: DiagramProps) {
  const W = width; const H = height;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className={`w-full ${className}`} style={{ background: BG }}>
      <line x1={55} y1={20} x2={55} y2={H-50} stroke={WHITE} strokeWidth={1.5}/>
      <line x1={55} y1={H-50} x2={W-20} y2={H-50} stroke={WHITE} strokeWidth={1.5}/>
      <text x={22} y={H/2} fill={WHITE} fontSize={10} transform={`rotate(-90,22,${H/2})`} textAnchor="middle">Wage (£)</text>
      <text x={W/2} y={H-12} fill={WHITE} fontSize={10} textAnchor="middle">Quantity of Labour</text>

      {/* MCL */}
      <line x1={75} y1={H-55} x2={225} y2={75} stroke={RED} strokeWidth={2}/>
      <text x={228} y={72} fill={RED} fontSize={10} fontWeight="bold">MCL</text>

      {/* ACL = Supply */}
      <line x1={75} y1={H-55} x2={W-40} y2={75} stroke={AMBER} strokeWidth={2}/>
      <text x={W-38} y={72} fill={AMBER} fontSize={10} fontWeight="bold">ACL</text>

      {/* MRP */}
      <line x1={75} y1={75} x2={W-40} y2={H-55} stroke={BLUE} strokeWidth={2}/>
      <text x={W-38} y={H-50} fill={BLUE} fontSize={10} fontWeight="bold">MRP</text>

      {/* W_min line — horizontal at competitive wage level */}
      <line x1={55} y1={175} x2={W-20} y2={175} stroke={GREEN} strokeWidth={2} strokeDasharray="8,4"/>
      <text x={W-18} y={172} fill={GREEN} fontSize={10} textAnchor="end">W_min (= W_comp)</text>

      {/* After minimum wage: MCL = W_min until it hits original MCL */}
      <line x1={55} y1={175} x2={320} y2={175} stroke={PURPLE} strokeWidth={2.5}/>
      <text x={165} y={168} fill={PURPLE} fontSize={9}>New MCL = W_min</text>

      {/* New equilibrium at MRP = W_min */}
      <circle cx={305} cy={175} r={5} fill={GREEN}/>
      <line x1={305} y1={175} x2={305} y2={H-50} stroke={GREEN} strokeWidth={1} strokeDasharray="4,3"/>
      <text x={305} y={H-33} fill={GREEN} fontSize={10} textAnchor="middle">Q_new</text>

      {/* Old monopsony equilibrium */}
      <circle cx={195} cy={225} r={4} fill={RED}/>
      <line x1={55} y1={265} x2={195} y2={265} stroke={RED} strokeWidth={1} strokeDasharray="4,3"/>
      <line x1={195} y1={225} x2={195} y2={H-50} stroke={ZINC} strokeWidth={1} strokeDasharray="4,3"/>
      <text x={38} y={268} fill={RED} fontSize={9} textAnchor="end">W_mono</text>
      <text x={195} y={H-33} fill={RED} fontSize={9} textAnchor="middle">Q_mono</text>

      <text x={W/2} y={22} fill={WHITE} fontSize={12} textAnchor="middle" fontWeight="bold">Minimum Wage in a Monopsony Market</text>
      <text x={W/2} y={36} fill={GREEN} fontSize={10} textAnchor="middle">W_min raises BOTH wages AND employment (Q_new &gt; Q_mono)</text>
    </svg>
  );
}

// ─── PPF ──────────────────────────────────────────────────────────────────────
export function PPFDiagram({ width = 400, height = 360, className = '' }: DiagramProps) {
  const W = width; const H = height;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className={`w-full ${className}`} style={{ background: BG }}>
      <line x1={50} y1={20} x2={50} y2={H-40} stroke={WHITE} strokeWidth={1.5}/>
      <line x1={50} y1={H-40} x2={W-20} y2={H-40} stroke={WHITE} strokeWidth={1.5}/>
      <text x={20} y={H/2} fill={WHITE} fontSize={10} transform={`rotate(-90,20,${H/2})`} textAnchor="middle">Good Y</text>
      <text x={W/2} y={H-10} fill={WHITE} fontSize={10} textAnchor="middle">Good X</text>

      {/* PPF — concave curve */}
      <path d={`M 55 60 Q 200 80 ${W-40} ${H-45}`} fill="none" stroke={AMBER} strokeWidth={2.5}/>
      <text x={W-60} y={H-50} fill={AMBER} fontSize={10}>PPF</text>

      {/* Point on PPF (efficient) */}
      <circle cx={180} cy={130} r={5} fill={GREEN}/>
      <text x={186} y={128} fill={GREEN} fontSize={10}>A (efficient)</text>

      {/* Point inside PPF (inefficient) */}
      <circle cx={140} cy={200} r={5} fill={RED}/>
      <text x={146} y={198} fill={RED} fontSize={10}>B (inefficient)</text>

      {/* Point outside PPF (unattainable) */}
      <circle cx={260} cy={90} r={5} fill={ZINC}/>
      <text x={266} y={88} fill={ZINC} fontSize={10}>C (unattainable)</text>

      <text x={W/2} y={22} fill={WHITE} fontSize={12} textAnchor="middle" fontWeight="bold">Production Possibility Frontier</text>
    </svg>
  );
}

// ─── MONOPOLY ────────────────────────────────────────────────────────────────
export function MonopolyDiagram({ width = 460, height = 380, className = '' }: DiagramProps) {
  const W = width; const H = height;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className={`w-full ${className}`} style={{ background: BG }}>
      <line x1={50} y1={20} x2={50} y2={H-40} stroke={WHITE} strokeWidth={1.5}/>
      <line x1={50} y1={H-40} x2={W-20} y2={H-40} stroke={WHITE} strokeWidth={1.5}/>
      <text x={20} y={H/2} fill={WHITE} fontSize={10} transform={`rotate(-90,20,${H/2})`} textAnchor="middle">Price / Cost (£)</text>
      <text x={W/2} y={H-10} fill={WHITE} fontSize={10} textAnchor="middle">Output (Q)</text>

      {/* AR (Demand) — downward sloping */}
      <line x1={70} y1={55} x2={W-30} y2={H-55} stroke={BLUE} strokeWidth={2}/>
      <text x={W-28} y={H-50} fill={BLUE} fontSize={10}>AR = D</text>

      {/* MR — steeper downward slope, same y-intercept */}
      <line x1={70} y1={55} x2={(70 + W - 30) / 2} y2={H-55} stroke={BLUE} strokeWidth={2} strokeDasharray="6,3"/>
      <text x={(70 + W - 30) / 2} y={H-50} fill={BLUE} fontSize={10}>MR</text>

      {/* MC — U-shaped approximation (upward slope) */}
      <path d={`M 70 ${H-80} Q 160 ${H-130} ${W-30} 100`} fill="none" stroke={RED} strokeWidth={2}/>
      <text x={W-28} y={105} fill={RED} fontSize={10}>MC</text>

      {/* ATC */}
      <path d={`M 70 ${H-60} Q 200 ${H-160} ${W-30} 130`} fill="none" stroke={AMBER} strokeWidth={1.5} strokeDasharray="4,3"/>
      <text x={W-28} y={135} fill={AMBER} fontSize={10}>ATC</text>

      {/* Profit max output Q_m at MR=MC */}
      <line x1={210} y1={195} x2={210} y2={H-40} stroke={ZINC} strokeWidth={1} strokeDasharray="4,3"/>
      <text x={210} y={H-25} fill={WHITE} fontSize={10} textAnchor="middle">Q_m</text>

      {/* Price P_m from AR at Q_m */}
      <circle cx={210} cy={148} r={4} fill={BLUE}/>
      <line x1={50} y1={148} x2={210} y2={148} stroke={ZINC} strokeWidth={1} strokeDasharray="4,3"/>
      <text x={38} y={152} fill={WHITE} fontSize={10} textAnchor="end">P_m</text>

      {/* ATC at Q_m */}
      <line x1={50} y1={195} x2={210} y2={195} stroke={AMBER} strokeWidth={1} strokeDasharray="4,3"/>
      <text x={38} y={199} fill={AMBER} fontSize={9} textAnchor="end">ATC</text>

      {/* Supernormal profit box */}
      <rect x={50} y={148} width={160} height={47} fill={`${GREEN}22`} stroke={GREEN} strokeWidth={1}/>
      <text x={130} y={175} fill={GREEN} fontSize={9} textAnchor="middle">Supernormal profit</text>

      <text x={W/2} y={22} fill={WHITE} fontSize={12} textAnchor="middle" fontWeight="bold">Monopoly — Profit Maximisation</text>
    </svg>
  );
}

// ─── PHILLIPS CURVE ───────────────────────────────────────────────────────────
export function PhillipsCurveDiagram({ width = 440, height = 360, className = '' }: DiagramProps) {
  const W = width; const H = height;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className={`w-full ${className}`} style={{ background: BG }}>
      <line x1={50} y1={20} x2={50} y2={H-40} stroke={WHITE} strokeWidth={1.5}/>
      <line x1={50} y1={H-40} x2={W-20} y2={H-40} stroke={WHITE} strokeWidth={1.5}/>
      <text x={20} y={H/2} fill={WHITE} fontSize={10} transform={`rotate(-90,20,${H/2})`} textAnchor="middle">Inflation Rate (%)</text>
      <text x={W/2} y={H-10} fill={WHITE} fontSize={10} textAnchor="middle">Unemployment Rate (%)</text>

      {/* SRPC1 */}
      <path d={`M ${W-50} ${H-60} Q 200 ${H-100} 80 60`} fill="none" stroke={BLUE} strokeWidth={2}/>
      <text x={75} y={55} fill={BLUE} fontSize={10}>SRPC₁</text>

      {/* SRPC2 — shifted right (expectations risen) */}
      <path d={`M ${W-30} ${H-90} Q 260 ${H-140} 130 40`} fill="none" stroke={AMBER} strokeWidth={2} strokeDasharray="6,3"/>
      <text x={125} y={35} fill={AMBER} fontSize={10}>SRPC₂ (↑ expectations)</text>

      {/* LRPC — vertical at NAIRU */}
      <line x1={250} y1={30} x2={250} y2={H-40} stroke={GREEN} strokeWidth={2} strokeDasharray="8,4"/>
      <text x={254} y={45} fill={GREEN} fontSize={10}>LRPC (NAIRU)</text>

      {/* 2% inflation target line */}
      <line x1={50} y1={H-90} x2={W-20} y2={H-90} stroke={ZINC} strokeWidth={1} strokeDasharray="3,3"/>
      <text x={W-18} y={H-87} fill={ZINC} fontSize={9} textAnchor="end">2% target</text>

      <text x={W/2} y={22} fill={WHITE} fontSize={12} textAnchor="middle" fontWeight="bold">The Phillips Curve</text>
    </svg>
  );
}

// ─── LORENZ CURVE ────────────────────────────────────────────────────────────
export function LorenzCurveDiagram({ width = 400, height = 380, className = '' }: DiagramProps) {
  const W = width; const H = height;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className={`w-full ${className}`} style={{ background: BG }}>
      <line x1={50} y1={20} x2={50} y2={H-50} stroke={WHITE} strokeWidth={1.5}/>
      <line x1={50} y1={H-50} x2={W-20} y2={H-50} stroke={WHITE} strokeWidth={1.5}/>
      <text x={20} y={H/2} fill={WHITE} fontSize={10} transform={`rotate(-90,20,${H/2})`} textAnchor="middle">Cumulative % of Income</text>
      <text x={W/2} y={H-15} fill={WHITE} fontSize={10} textAnchor="middle">Cumulative % of Population</text>

      {/* 45° line — perfect equality */}
      <line x1={50} y1={H-50} x2={W-20} y2={20} stroke={GREEN} strokeWidth={1.5} strokeDasharray="5,3"/>
      <text x={W-60} y={35} fill={GREEN} fontSize={10}>Perfect equality</text>

      {/* Lorenz curve — bowed out */}
      <path d={`M 50 ${H-50} Q 160 ${H-55} ${W-20} 20`} fill="none" stroke={AMBER} strokeWidth={2.5}/>
      <text x={180} y={H-30} fill={AMBER} fontSize={10}>Lorenz curve</text>

      {/* Gini annotation */}
      <path d={`M 50 ${H-50} Q 160 ${H-55} ${W-20} 20 L 50 20 Z`} fill={`${AMBER}15`}/>
      <path d={`M 50 ${H-50} L ${W-20} 20 L 50 20 Z`} fill={`${GREEN}15`}/>
      <text x={150} y={150} fill={AMBER} fontSize={9} textAnchor="middle">Area A</text>
      <text x={220} y={100} fill={GREEN} fontSize={9} textAnchor="middle">Area B</text>
      <text x={W/2} y={250} fill={WHITE} fontSize={9} textAnchor="middle">Gini = A / (A + B)</text>

      <text x={W/2} y={22} fill={WHITE} fontSize={12} textAnchor="middle" fontWeight="bold">Lorenz Curve & Gini Coefficient</text>
    </svg>
  );
}

// ─── EXCHANGE RATE ────────────────────────────────────────────────────────────
export function ExchangeRateDiagram({ width = 400, height = 340, className = '' }: DiagramProps) {
  const W = width; const H = height;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className={`w-full ${className}`} style={{ background: BG }}>
      <line x1={50} y1={20} x2={50} y2={H-40} stroke={WHITE} strokeWidth={1.5}/>
      <line x1={50} y1={H-40} x2={W-20} y2={H-40} stroke={WHITE} strokeWidth={1.5}/>
      <text x={20} y={H/2} fill={WHITE} fontSize={10} transform={`rotate(-90,20,${H/2})`} textAnchor="middle">Exchange Rate (£/$)</text>
      <text x={W/2} y={H-10} fill={WHITE} fontSize={10} textAnchor="middle">Quantity of £</text>

      {/* Supply of £ — upward sloping */}
      <line x1={70} y1={H-70} x2={W-30} y2={60} stroke={AMBER} strokeWidth={2}/>
      <text x={W-28} y={65} fill={AMBER} fontSize={10}>S£</text>

      {/* Demand for £ — downward sloping */}
      <line x1={70} y1={60} x2={W-30} y2={H-70} stroke={BLUE} strokeWidth={2}/>
      <text x={W-28} y={H-65} fill={BLUE} fontSize={10}>D£</text>

      {/* D£ shift left — depreciation */}
      <line x1={70} y1={80} x2={W-60} y2={H-70} stroke={BLUE} strokeWidth={1.5} strokeDasharray="6,3"/>
      <text x={W-58} y={H-65} fill={BLUE} fontSize={10}>D£₁ (depreciation)</text>
      <text x={200} y={H/2-20} fill={BLUE} fontSize={9}>← demand for £ falls</text>

      {/* Equilibrium */}
      <circle cx={W/2} cy={H/2-10} r={4} fill={WHITE}/>
      <line x1={50} y1={H/2-10} x2={W/2} y2={H/2-10} stroke={ZINC} strokeWidth={1} strokeDasharray="4,3"/>
      <text x={38} y={H/2-7} fill={WHITE} fontSize={9} textAnchor="end">e*</text>

      <text x={W/2} y={22} fill={WHITE} fontSize={12} textAnchor="middle" fontWeight="bold">Exchange Rate Determination</text>
    </svg>
  );
}

// ─── TARIFF DIAGRAM ───────────────────────────────────────────────────────────
export function TariffDiagram({ width = 460, height = 370, className = '' }: DiagramProps) {
  const W = width; const H = height;
  // Prices
  const pWorld = H - 130;   // world price (low)
  const pTariff = H - 180;  // world + tariff
  const pDom = H - 230;     // domestic equilibrium (high, without trade)

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className={`w-full ${className}`} style={{ background: BG }}>
      <line x1={50} y1={20} x2={50} y2={H-40} stroke={WHITE} strokeWidth={1.5}/>
      <line x1={50} y1={H-40} x2={W-20} y2={H-40} stroke={WHITE} strokeWidth={1.5}/>
      <text x={20} y={H/2} fill={WHITE} fontSize={10} transform={`rotate(-90,20,${H/2})`} textAnchor="middle">Price (£)</text>
      <text x={W/2} y={H-10} fill={WHITE} fontSize={10} textAnchor="middle">Quantity</text>

      {/* Domestic supply */}
      <line x1={70} y1={H-60} x2={W-30} y2={50} stroke={AMBER} strokeWidth={2}/>
      <text x={W-28} y={55} fill={AMBER} fontSize={10}>S_domestic</text>

      {/* Domestic demand */}
      <line x1={70} y1={50} x2={W-30} y2={H-60} stroke={BLUE} strokeWidth={2}/>
      <text x={W-28} y={H-55} fill={BLUE} fontSize={10}>D_domestic</text>

      {/* World price line */}
      <line x1={50} y1={pWorld} x2={W-20} y2={pWorld} stroke={GREEN} strokeWidth={1.5} strokeDasharray="5,3"/>
      <text x={38} y={pWorld+4} fill={GREEN} fontSize={9} textAnchor="end">P_world</text>

      {/* Tariff price line */}
      <line x1={50} y1={pTariff} x2={W-20} y2={pTariff} stroke={RED} strokeWidth={1.5} strokeDasharray="5,3"/>
      <text x={38} y={pTariff+4} fill={RED} fontSize={9} textAnchor="end">P_tariff</text>

      {/* Tariff bracket */}
      <line x1={W-25} y1={pWorld} x2={W-25} y2={pTariff} stroke={RED} strokeWidth={2}/>
      <text x={W-22} y={(pWorld + pTariff)/2} fill={RED} fontSize={9}>Tariff</text>

      {/* Labels */}
      <text x={W/2} y={22} fill={WHITE} fontSize={12} textAnchor="middle" fontWeight="bold">Effect of a Tariff on Imports</text>
      <text x={W/2} y={36} fill={ZINC} fontSize={9} textAnchor="middle">Tariff raises domestic price → D.prod↑, Imports↓, Consumer surplus↓</text>
    </svg>
  );
}

// ─── DIAGRAM REGISTRY ────────────────────────────────────────────────────────
import type { DiagramId } from '@/lib/revision/types';

export const DIAGRAM_COMPONENTS: Partial<Record<DiagramId, React.ComponentType<DiagramProps>>> = {
  ad_as:              ADASdiagram,
  supply_demand:      SupplyDemandDiagram,
  labour_monopsony:   MonopsonyDiagram,
  min_wage:           MinWageMonopsonyDiagram,
  neg_externality:    NegExternalityDiagram,
  pos_externality:    PosExternalityDiagram,
  labour_competitive: CompetitiveLabourDiagram,
  ppf:                PPFDiagram,
  monopoly:           MonopolyDiagram,
  phillips_curve:     PhillipsCurveDiagram,
  lorenz_curve:       LorenzCurveDiagram,
  exchange_rate:      ExchangeRateDiagram,
  tariff:             TariffDiagram,
};

export function DiagramRenderer({ id, className }: { id: DiagramId; className?: string }) {
  const Component = DIAGRAM_COMPONENTS[id];
  if (!Component) {
    return (
      <div className={`border border-zinc-800 bg-zinc-950 p-4 text-xs text-zinc-500 font-mono ${className}`}>
        Diagram: {id}
      </div>
    );
  }
  return <Component className={className} />;
}
