export const equipment = [
  { id: 1, name: "Centrifugal Pump A", category: "Pump", status: "Running", health: 92, location: "Plant Floor 1", lastService: "2026-04-10", nextService: "2026-07-10", icon: "💧" },
  { id: 2, name: "Induction Motor M1", category: "Motor", status: "Running", health: 78, location: "Drive Room", lastService: "2026-03-22", nextService: "2026-06-22", icon: "⚡" },
  { id: 3, name: "Hydraulic Unit H1", category: "Hydraulics", status: "Warning", health: 55, location: "Press Shop", lastService: "2026-02-15", nextService: "2026-05-15", icon: "🔩" },
  { id: 4, name: "Air Compressor AC1", category: "Pneumatics", status: "Running", health: 88, location: "Utility Room", lastService: "2026-04-01", nextService: "2026-07-01", icon: "💨" },
  { id: 5, name: "Conveyor Belt A", category: "Conveyor", status: "Running", health: 70, location: "Assembly Line", lastService: "2026-03-05", nextService: "2026-06-05", icon: "🏭" },
  { id: 6, name: "Boiler System B", category: "Boiler", status: "Critical", health: 40, location: "Boiler House", lastService: "2026-01-20", nextService: "2026-04-20", icon: "🔥" },
  { id: 7, name: "Gearbox GB2", category: "Gearbox", status: "Running", health: 83, location: "Milling Section", lastService: "2026-04-18", nextService: "2026-07-18", icon: "⚙️" },
  { id: 8, name: "PLC Panel P1", category: "PLC", status: "Running", health: 95, location: "Control Room", lastService: "2026-04-25", nextService: "2026-10-25", icon: "🖥️" },
];

export const troubleshootingData = [
  {
    id: 1, equipment: "Induction Motor M1", category: "Motor", icon: "⚡", severity: "High",
    problem: "Motor Overheating & Thermal Trip",
    description: "Motor surface temperature exceeds 85°C and thermal overload relay trips after 20 minutes of operation under full load.",
    causes: ["Overloading beyond rated capacity", "Blocked cooling fins and ventilation", "Single phasing — one phase lost", "Worn bearings causing friction", "Low supply voltage"],
    steps: ["Apply LOTO — isolate all energy sources", "Measure supply voltage on all 3 phases (±5% tolerance)", "Check current draw with clamp meter vs nameplate FLA", "Inspect cooling fan and clear any blockage", "Measure winding insulation resistance (min 1MΩ)", "Check bearing temperature with IR thermometer", "Verify overload relay trip current setting"],
    tools: ["Clamp Meter", "Multimeter", "Megohmmeter", "IR Thermometer"],
    safety: "Allow motor to cool before touching. Beware residual voltage in capacitors. Full LOTO required."
  },
  {
    id: 2, equipment: "Centrifugal Pump A", category: "Pump", icon: "💧", severity: "Medium",
    problem: "Pump Cavitation — Crackling Noise",
    description: "Pump produces a crackling/rattling noise during operation. Flow rate has dropped 30% and discharge pressure is unstable.",
    causes: ["Insufficient NPSH available", "Clogged suction strainer", "Air leak in suction line", "Fluid temperature too high", "Pump running above rated speed"],
    steps: ["Check suction pressure gauge — low reading confirms cavitation", "Inspect and clean suction strainer/filter", "Check suction line for air leaks using soapy water", "Reduce pump speed if VFD-controlled", "Verify NPSH available exceeds NPSH required", "Lower fluid temperature if possible", "Increase suction pipe diameter or reduce length"],
    tools: ["Pressure Gauge", "Vacuum Gauge", "Vibration Analyzer"],
    safety: "Depressurize and drain system before opening connections. Hot fluids cause severe burns."
  },
  {
    id: 3, equipment: "Hydraulic Unit H1", category: "Hydraulics", icon: "🔩", severity: "High",
    problem: "Hydraulic Cylinder Drifting Under Load",
    description: "Hydraulic cylinder slowly drifts down when load is applied and directional valve is in neutral. Drift rate is approximately 5mm/min.",
    causes: ["Worn cylinder piston seals — internal bypass", "Leaking directional control valve spool", "Contaminated oil causing valve sticking", "Counterbalance valve set too low"],
    steps: ["Close manual shutoff valves to isolate cylinder", "Monitor if drift continues — if yes, leak is external", "If drift stops when isolated, fault is in the valve", "Remove and inspect directional valve spool for wear", "Check cylinder rod seal for external leakage", "Measure cylinder bypass flow", "Replace worn seals or valve spool"],
    tools: ["Pressure Gauges", "Flow Meter", "Seal Kit"],
    safety: "NEVER work under unsupported hydraulic loads. Block loads mechanically before any maintenance."
  },
  {
    id: 4, equipment: "Air Compressor AC1", category: "Pneumatics", icon: "💨", severity: "Medium",
    problem: "Compressor Not Building Rated Pressure",
    description: "Air compressor runs continuously but maximum pressure only reaches 5.5 bar instead of rated 8 bar. Duty cycle is 95%.",
    causes: ["Worn piston rings or valve plates", "Air leaks throughout distribution system", "Clogged intake air filter", "Pressure relief valve stuck open", "Belt slipping on belt-driven unit"],
    steps: ["Check intake air filter — clean or replace", "Perform leak survey using ultrasonic detector", "Check belt tension and condition", "Test pressure relief valve operation", "Perform cylinder leak-down test", "Inspect valve plates for wear or carbon buildup"],
    tools: ["Pressure Gauge", "Ultrasonic Leak Detector", "Belt Tension Gauge"],
    safety: "Never exceed rated pressure. Drain condensate before opening drain valves. Wear eye protection."
  },
  {
    id: 5, equipment: "Conveyor Belt A", category: "Conveyor", icon: "🏭", severity: "Low",
    problem: "Belt Mistracking to One Side",
    description: "Conveyor belt consistently drifts to the right side, causing edge wear and occasional spillage. Problem worsens under full load.",
    causes: ["Misaligned tail pulley", "Uneven belt tension across width", "Material buildup on pulleys", "Seized idler rollers", "Off-center loading point"],
    steps: ["Observe belt tracking from safe distance while running", "Check tail pulley alignment — adjust if off-center", "Inspect all idlers — replace seized ones", "Clean material buildup from pulleys", "Verify loading point is centered", "Adjust training idlers — move in direction belt needs to go"],
    tools: ["Measuring Tape", "Alignment Tools", "Belt Tension Gauge"],
    safety: "LOTO before any physical adjustment. Never reach into moving conveyor."
  },
  {
    id: 6, equipment: "Boiler System B", category: "Boiler", icon: "🔥", severity: "Critical",
    problem: "Low Water Level Alarm — Emergency",
    description: "Low water level alarm activated. Feedwater pump running but water level not recovering. Steam demand is normal.",
    causes: ["Feedwater control valve malfunction", "Tube leak inside boiler", "Water level gauge blocked — false reading", "Feedwater pump cavitating"],
    steps: ["⚠️ CRITICAL — Shut down burner immediately if level critically low", "Do NOT add cold water to a hot dry boiler", "Check feedwater pump operation and discharge pressure", "Inspect feedwater control valve position", "Verify water level gauge is not blocked — blow down gauge glass", "Check for visible leaks on boiler body and fittings", "After safe cooldown — inspect internally for tube leaks"],
    tools: ["Pressure Gauge", "Water Level Gauge", "Multimeter"],
    safety: "⚠️ EXTREME HAZARD. Low water boiler operation risks catastrophic explosion. Emergency shutdown immediately."
  },
];

export const safetyData = [
  {
    id: 1, equipment: "Boiler System B", icon: "🔥",
    title: "Boiler Safety Procedures",
    description: "Always wear heat-resistant PPE and face shield. Check pressure gauges and safety valves daily before startup. Verify water level is within safe operating range. Never bypass low-water cutoff devices.",
    procedures: ["Wear heat-resistant gloves and face shield", "Check pressure relief valve daily — lift test weekly", "Verify water level gauge reading before startup", "Never bypass safety interlocks or low-water cutoffs", "Maintain combustion air supply — never block flue"],
    ppe: ["Heat-resistant gloves", "Face shield", "Fire-resistant clothing", "Safety boots"],
    loto: true
  },
  {
    id: 2, equipment: "CNC Machine", icon: "🔨",
    title: "CNC Machine Safety",
    description: "Ensure all safety guards are in place and interlocking mechanisms are functional before operation. Never bypass interlocking mechanisms. Clean metal shaving residue regularly to prevent fire and slip hazards.",
    procedures: ["Verify all guards are in place before starting", "Never bypass interlocking mechanisms", "Clean metal shavings after each shift", "Wear safety glasses and steel-toe boots at all times", "Ensure E-stop is accessible and functional"],
    ppe: ["Safety glasses", "Steel-toe boots", "Cut-resistant gloves", "Hearing protection"],
    loto: true
  },
  {
    id: 3, equipment: "Conveyor Belt A", icon: "🏭",
    title: "Conveyor Belt Safety",
    description: "Keep clear of all moving parts at all times. Perform Lockout/Tagout (LOTO) before beginning any belt adjustments, idler replacement, or motor maintenance. Install nip-point guards on all in-running nip points.",
    procedures: ["Apply full LOTO before any maintenance", "Never reach into moving conveyor", "Install and maintain nip-point guards", "Use belt tracking tools — never use hands", "Ensure emergency pull-cord is functional along full length"],
    ppe: ["Safety glasses", "Gloves", "Steel-toe boots", "High-visibility vest"],
    loto: true
  },
  {
    id: 4, equipment: "Air Compressor AC1", icon: "💨",
    title: "Air Compressor Safety",
    description: "Relieve tank pressure completely before servicing any lines, fittings, or components. Wear protective eyewear when blowing off dust or debris. Never exceed rated working pressure. Inspect pressure vessel annually.",
    procedures: ["Relieve all pressure before opening any connections", "Never exceed rated working pressure", "Drain condensate daily — prevent corrosion", "Inspect pressure vessel for corrosion annually", "Keep area around compressor clear and ventilated"],
    ppe: ["Safety glasses", "Hearing protection", "Gloves"],
    loto: true
  },
  {
    id: 5, equipment: "Hydraulic Unit H1", icon: "🔩",
    title: "Hydraulic System Safety",
    description: "Hydraulic injection injuries are life-threatening. Never use hands to check for hydraulic leaks — use cardboard. Always depressurize system before disconnecting any hose or fitting. Block loads mechanically before working under them.",
    procedures: ["Never use hands to find hydraulic leaks", "Depressurize fully before disconnecting hoses", "Block loads mechanically before working underneath", "Wear face shield when working near high-pressure lines", "Dispose of hydraulic oil per environmental regulations"],
    ppe: ["Face shield", "Chemical-resistant gloves", "Safety boots", "Apron"],
    loto: true
  },
  {
    id: 6, equipment: "Induction Motor M1", icon: "⚡",
    title: "Electrical Motor Safety",
    description: "Always verify zero energy state before touching motor terminals or windings. Check for residual voltage in capacitors on single-phase motors. Ensure proper grounding before energizing. Arc flash PPE required for work on live panels.",
    procedures: ["Verify zero energy with multimeter before touching", "Check capacitor discharge on single-phase motors", "Ensure proper grounding before energizing", "Wear arc flash PPE for live panel work", "Never work alone on high-voltage equipment"],
    ppe: ["Arc flash suit (if live work)", "Insulated gloves", "Safety glasses", "Safety boots"],
    loto: true
  },
];

export const maintenanceSchedule = [
  { id: 1, equipment: "Centrifugal Pump A", task: "Bearing lubrication and alignment check", type: "Preventive", frequency: "Monthly", nextDue: "2026-06-10", assignee: "Tech A", status: "Upcoming", priority: "Medium", icon: "💧" },
  { id: 2, equipment: "Induction Motor M1", task: "Insulation resistance test and thermal scan", type: "Predictive", frequency: "Quarterly", nextDue: "2026-06-22", assignee: "Tech B", status: "Upcoming", priority: "High", icon: "⚡" },
  { id: 3, equipment: "Boiler System B", task: "Safety valve lift test and water quality check", type: "Preventive", frequency: "Weekly", nextDue: "2026-05-27", assignee: "Tech C", status: "Overdue", priority: "Critical", icon: "🔥" },
  { id: 4, equipment: "Hydraulic Unit H1", task: "Oil sample analysis and filter replacement", type: "Predictive", frequency: "Monthly", nextDue: "2026-05-25", assignee: "Tech A", status: "Overdue", priority: "High", icon: "🔩" },
  { id: 5, equipment: "Air Compressor AC1", task: "Belt tension check and intake filter cleaning", type: "Preventive", frequency: "Monthly", nextDue: "2026-07-01", assignee: "Tech D", status: "Scheduled", priority: "Medium", icon: "💨" },
  { id: 6, equipment: "Conveyor Belt A", task: "Belt tracking adjustment and idler inspection", type: "Preventive", frequency: "Weekly", nextDue: "2026-05-27", assignee: "Tech B", status: "Scheduled", priority: "Medium", icon: "🏭" },
  { id: 7, equipment: "Gearbox GB2", task: "Oil level check and breather vent cleaning", type: "Preventive", frequency: "Monthly", nextDue: "2026-07-18", assignee: "Tech C", status: "Scheduled", priority: "Low", icon: "⚙️" },
  { id: 8, equipment: "PLC Panel P1", task: "Program backup and terminal connection check", type: "Preventive", frequency: "Bi-Annual", nextDue: "2026-10-25", assignee: "Tech D", status: "Scheduled", priority: "Medium", icon: "🖥️" },
];
