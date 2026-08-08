/* ============================================================
   STG Pacs — main.js
   Packway-style Layout, Dark Mode, 18 PDF Products & Modal Details
   ============================================================ */

/* ── Dark Mode Theme Handler ── */
function initTheme() {
  const saved = localStorage.getItem('stgpacs_theme');
  if (saved === 'dark' || (!saved && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
    document.documentElement.classList.add('dark-theme');
    document.body?.classList.add('dark-theme');
  } else {
    document.documentElement.classList.remove('dark-theme');
    document.body?.classList.remove('dark-theme');
  }
  updateThemeIcons();
}

function toggleTheme() {
  const isDark = document.documentElement.classList.toggle('dark-theme');
  document.body?.classList.toggle('dark-theme', isDark);
  localStorage.setItem('stgpacs_theme', isDark ? 'dark' : 'light');
  updateThemeIcons();
}

function updateThemeIcons() {
  const isDark = document.documentElement.classList.contains('dark-theme');
  document.querySelectorAll('#theme-toggle').forEach(btn => {
    btn.textContent = isDark ? '☀️' : '🌙';
    btn.title = isDark ? 'Switch to Light Theme' : 'Switch to Dark Theme';
    btn.setAttribute('aria-label', isDark ? 'Switch to Light Theme' : 'Switch to Dark Theme');
  });
}

// Immediate theme check to avoid flash
initTheme();

/* ── Complete Products Manifest (18 PDF Products) ── */
const PRODUCTS = [
  {
    "id": "pg-sa01",
    "name": "PG-SA01 Semi-Automatic Strapping Machine",
    "category": "strapping",
    "appTab": "strapping",
    "image": "images/products/PG-_SA_p1_img2.png",
    "gallery": [
      "images/products/PG-_SA_p1_img2.png",
      "images/products/PG-_SA_p1_img3.png"
    ],
    "desc": "Instant heating in 20 seconds. Economical design of control switch with independent PCB controlling feeding, tensioning and heating. External adjustable tension knob provides simple operation. Energy saving mode activates within 15 seconds of non-use. Innovatory die-cast seal blade eliminates blade distortion, short circuiting and rapid aging.",
    "features": [
      "Instant heating in 20 seconds for rapid operation",
      "Economical design of control switch; independent PCB controls feeding, tensioning and heating",
      "External adjustable tension knob provides simple operation (optional)",
      "Energy saving mode activates within 15 seconds of non-use and allows for instant operation",
      "Innovatory die-cast seal blade eliminates blade distortion, short circuiting and rapid aging",
      "Easier changeover of straps suitable for 6~15mm strap width through strap guide",
      "Stainless steel frame is available for strapping humid products"
    ],
    "specs": {
      "Strap Width": "6 ~ 15 mm",
      "Heating Time": "Instant 20 seconds",
      "Energy Saving": "Auto-stop after 15 seconds",
      "Control System": "Independent PCB setup",
      "Seal Blade": "Innovatory Die-Cast Seal Blade",
      "Frame Option": "Stainless Steel for Humid Products"
    }
  },
  {
    "id": "pg-sa02",
    "name": "PG-SA02 Low-Table Semi-Automatic Strapping Machine",
    "category": "strapping",
    "appTab": "strapping",
    "image": "images/products/PG-_SA_p2_img2.png",
    "gallery": [
      "images/products/PG-_SA_p2_img2.png",
      "images/products/PG-_SA_p2_img3.png",
      "images/products/PG-_SA_p3_img2.png"
    ],
    "desc": "Simplified operation process to fit habits of most operators. Motor stops automatically in 15-60 seconds of non-use for power saving and instant operation. Lift-type tabletop allows convenient maintenance, while independent PCB setups isolate malfunctions to reduce repair downtime. Low table height of 480mm tailored for low working environments.",
    "features": [
      "Easy Operation \u2014 simplified operation process to fit habits of most operators",
      "Power Saving \u2014 motor stops in 15-60 seconds of non-use and allows instant operation",
      "Easy Maintenance \u2014 lift type tabletop allows convenient maintenance; independent PCB setups isolate malfunction",
      "Easy Tension Adjusts \u2014 external mechanical tension knob for easy tension force selection",
      "Easy Straps Change \u2014 change strap width easily using strap width guiders",
      "Safety Design \u2014 DC24V internal powering eliminates shock risk and prolongs machine life (excluding motor)",
      "Low Table Design \u2014 table height 480MM suitable for low working environments"
    ],
    "specs": {
      "Strap Width": "6 ~ 15 mm",
      "Table Height": "480 mm (Low Table Design)",
      "Motor Control": "Auto stop in 15-60 seconds",
      "Internal Safety": "DC24V Low Voltage",
      "Maintenance": "Lift-Type Tabletop",
      "Tension Adjust": "External Mechanical Knob"
    }
  },
  {
    "id": "pg-as03",
    "name": "PG-AS03 Automatic Strapping Machine",
    "category": "strapping",
    "appTab": "strapping",
    "image": "images/products/PG-_AS_p1_img2.png",
    "gallery": [
      "images/products/PG-_AS_p1_img2.png",
      "images/products/PG-_AS_p1_img3.png"
    ],
    "desc": "Modular designed aluminum alloy arch, easy to assemble and disassemble. Features auto strap positioning and retry feeding functions for user-friendly operation. Operates via control panel, ball switch, or foot pedal switch. Internal 24V electrical supply protects operators from shock.",
    "features": [
      "Modular designed Aluminum alloy arch \u2014 easy to assemble and disassemble",
      "Auto strap positioning and retry feeding functions enable user-friendly operation",
      "Convenient operating modes: Control Panel, Ball Switch, and Foot Pedal Switch",
      "Internal electricity is 24V accessing, preventing operators from electrical shock",
      "CKD frame structure with durable powder painting on frame",
      "Optional custom color changes on iron arch cover, front doors & frame"
    ],
    "specs": {
      "Arch Design": "Modular Aluminum Alloy Arch",
      "Operation Switches": "Control Panel / Ball Switch / Foot Pedal Switch",
      "Internal Voltage": "24V Low Voltage Safety",
      "Strap Feeding": "Auto Strap Positioning & Re-try Feeding",
      "Frame Build": "CKD Frame with Powder Coating"
    }
  },
  {
    "id": "pg-fas04",
    "name": "PG-FAS04 Fully Automatic Power Roller Strapping System",
    "category": "strapping",
    "appTab": "strapping",
    "image": "images/products/PG-_AS_p2_img2.png",
    "gallery": [
      "images/products/PG-_AS_p2_img2.png",
      "images/products/PG-_AS_p2_img3.png",
      "images/products/PG-_AS_p3_img2.png"
    ],
    "desc": "Standardized power roller table model equipped with 2 sets of photocells and pneumatic press bar (JN-85PRAPN-2HT). Selectable strap count: 1, 2, 3, or no strapping on packages. Connects with input and output conveyors as a complete automated strapping system.",
    "features": [
      "Standardized power roller table model with 2 sets of photocells and pneumatic press bar JN-85PRAPN-2HT",
      "Optional strap count: 1, 2, 3, or no strapping on packages (more options available before order is fixed)",
      "Incorporate with input and output conveyors as a complete strapping system",
      "Optional photocell to control table transmitting \u2014 auto-stops table when no package is input",
      "Equipped with Table Roller Cover",
      "Customize arch size; table sweep inverter (optional)"
    ],
    "specs": {
      "Photocells": "2 Sets Photocell Sensors",
      "Press Bar": "Pneumatic Press Bar (JN-85PRAPN-2HT)",
      "Strap Options": "1, 2, 3 or 0 Straps (Selectable)",
      "Table Top": "Power Roller with Roller Cover",
      "Conveyor Control": "Sync with Input/Output Conveyors"
    }
  },
  {
    "id": "pg-online-strapping",
    "name": "Online Strapping Machine",
    "category": "strapping",
    "appTab": "strapping",
    "image": "images/products/Online_strapping_machine__p1_img2.jpeg",
    "gallery": [
      "images/products/Online_strapping_machine__p1_img2.jpeg"
    ],
    "desc": "Standardized power roller table model with 2 sets of photocell. Configurable for 1, 2, or 0 straps on packages. Incorporates with input and output conveyors into an inline automated strapping line.",
    "features": [
      "Standardized power roller table model with 2 sets of photocell",
      "Optional straps No. is available for 1, 2 or no strapping on packages",
      "More straps application options available before order is fixed",
      "Incorporate with input and output conveyors as an inline strapping system",
      "Optional photocell to control table transmitting \u2014 auto-stops table when no package input",
      "Equipped with protective Table Roller Cover"
    ],
    "specs": {
      "Photocells": "2 Sets Photocell Sensors",
      "Strapping Program": "1, 2 or 0 Straps (Bypass)",
      "Line Integration": "Input/Output Conveyor Control Sync",
      "Protective Cover": "Table Roller Cover Included"
    }
  },
  {
    "id": "pg-ct01",
    "name": "PG-CT01 Standard Top & Bottom Belt Carton Sealer",
    "category": "sealers",
    "appTab": "sealing",
    "image": "images/products/PG-_CT_N_p1_img3.jpeg",
    "gallery": [
      "images/products/PG-_CT_N_p1_img3.jpeg",
      "images/products/PG-_CT_N_p1_img4.jpeg"
    ],
    "desc": "Equipped with Top & Bottom Belts to transport light cartons and maintain center tape sealing on cartons. Compact design suitable for diverse workspace environments.",
    "features": [
      "Equipped with Top & Bottom Belts to transport light cartons",
      "Keeps sealing precisely on the center of cartons",
      "Suitable for various carton sizes for adhesive tape sealing",
      "Compact design can be used in many different working spaces",
      "Optional extensive working table can integrate various packaging equipment on a packing line"
    ],
    "specs": {
      "Drive Belts": "Top & Bottom Belts",
      "Tape Type": "Adhesive OPP Tape",
      "Sealing Position": "Top & Bottom Center Seal",
      "Carton Range": "Various Uniform Box Sizes",
      "Extension Table": "Optional Extensive Working Table"
    }
  },
  {
    "id": "pg-ct02",
    "name": "PG-CT02 Top & Side Double-Belt Auto Flap Folding Carton Sealer",
    "category": "sealers",
    "appTab": "sealing",
    "image": "images/products/PG-_CT_N_p2_img2.jpeg",
    "gallery": [
      "images/products/PG-_CT_N_p2_img2.jpeg",
      "images/products/PG-_CT_N_p2_img3.png"
    ],
    "desc": "Equipped with top, side double-belts driven to transport both heavy and light cartons. Automatically folds front flap, rear flap, and side flaps upon feeding, then applies top and bottom adhesive tape simultaneously.",
    "features": [
      "Equipped with top, side double-belts driven \u2014 transports both heavy and light cartons",
      "Automatically folds front flap, rear flap, and side flaps when carton is fed into machine",
      "Seals two tapes on top and bottom at one time",
      "Height and width of carton easily adjusted by manual crank handle",
      "Durable and stable driven belts provide easy continuous sealing operations",
      "Optional extensive working tables integrate various packaging equipment on a packing line"
    ],
    "specs": {
      "Drive Belts": "Top & Side Double Belts",
      "Flap Folding": "Auto Front, Rear, and Side Flap Folding",
      "Sealing Action": "Top & Bottom Simultaneous Taping",
      "Adjustment": "Crank Handle Height & Width Adjust",
      "Belt Durability": "Heavy-Duty Continuous Drive Belts"
    }
  },
  {
    "id": "pg-ct03",
    "name": "PG-CT03 Top & Side Belt Random Carton Sealer with Sensor",
    "category": "sealers",
    "appTab": "sealing",
    "image": "images/products/PG-_CT_N_p3_img2.png",
    "gallery": [
      "images/products/PG-_CT_N_p3_img2.png",
      "images/products/PG-_CT_N_p3_img3.jpeg"
    ],
    "desc": "Equipped with top and side double-belts drive and advanced peak type cutting blade for clean tape cutting. Interlocks with automatic strapping machinery using sensors for synchronized line packaging.",
    "features": [
      "Equipped with top and side double-belts \u2014 transports both heavy and light cartons",
      "Advanced peak type cutting blade easily cuts off adhesive tape without jagged or torn edges",
      "Interfaces with auto packaging equipment such as auto strapping machinery with sensors",
      "Seals two tapes on top and bottom at one time",
      "Simplified operating device easily fits different carton shapes",
      "Optional extensive working tables"
    ],
    "specs": {
      "Drive System": "Top & Side Double Belts",
      "Cutting Blade": "Advanced Peak Type Blade (Clean Cut)",
      "Integration": "Sensor Interlocked with Auto Strapping",
      "Tape Application": "Top & Bottom Simultaneous",
      "Operating Device": "Simplified Multi-Shape Carton Guide"
    }
  },
  {
    "id": "pg-ct04",
    "name": "PG-CT04 Side Sealing Carton Sealer",
    "category": "sealers",
    "appTab": "sealing",
    "image": "images/products/PG-_CT_N_p4_img2.png",
    "gallery": [
      "images/products/PG-_CT_N_p4_img2.png",
      "images/products/PG-_CT_N_p4_img3.jpeg"
    ],
    "desc": "Equipped with top and bottom belts to transport heavy and light cartons. Applies two adhesive tapes on the right and left sides of cartons simultaneously.",
    "features": [
      "Seals two adhesive tapes on the right and left side at one time",
      "Top and bottom belts transport both heavy and light cartons",
      "Advanced peak type cutting blade easily cuts off adhesive tape cleanly",
      "Interfaces with auto packaging equipment such as auto strapping machinery with sensors",
      "Optional extensive working tables integrate equipment on a packing line"
    ],
    "specs": {
      "Sealing Orientation": "Right & Left Side Taping",
      "Drive Belts": "Top & Bottom Belts",
      "Blade Type": "Advanced Peak Type Cutting Blade",
      "Line Integration": "Sensor Interlock Compatible"
    }
  },
  {
    "id": "pg-ct05",
    "name": "PG-CT05 Fully Automatic Pneumatic 4-Taping-Head Carton Sealer",
    "category": "sealers",
    "appTab": "sealing",
    "image": "images/products/PG-_CT_N_p5_img2.jpeg",
    "gallery": [
      "images/products/PG-_CT_N_p5_img2.jpeg",
      "images/products/PG-_CT_N_p5_img3.png",
      "images/products/PG-_CT_N_p6_img2.jpeg",
      "images/products/PG-_CT_N_p6_img3.png"
    ],
    "desc": "Equipped with top & bottom belts driving device with 4 sets of taping heads on both sides. Width & height of cartons are automatically adjusted by an automatic pneumatic system for fully-automatic packing lines.",
    "features": [
      "Equipped with top & bottom belts driving device with 4 sets of taping heads on both sides",
      "Carton width & height adjusted automatically by automatic pneumatic system",
      "Suitable for fully-automatic packing system with various sizes of cartons",
      "Equipped with power roller table and pneumatic pushing bar",
      "Durable and stable driven belts for continuous sealing applications",
      "Open offer for customized machinery"
    ],
    "specs": {
      "Taping Heads": "4 Sets of Taping Heads (Both Sides)",
      "Dimension Adjust": "Fully Automatic Pneumatic System",
      "Drive Belts": "Top & Bottom Belt Drive",
      "Conveyor": "Power Roller Table + Pneumatic Push Bar",
      "Operation Mode": "Fully Automatic Random Carton Line"
    }
  },
  {
    "id": "pg-combo-tape-strap",
    "name": "PG Taping and Strapping Combo Machine",
    "category": "inline",
    "appTab": "forming",
    "image": "images/products/PG_TAPING_AND_STRAPPING_COMBO_MACHINE_p1_img2.png",
    "gallery": [
      "images/products/PG_TAPING_AND_STRAPPING_COMBO_MACHINE_p1_img2.png"
    ],
    "desc": "Economic semi-automatic inline system combining carton tape sealing with automatic strapping. Features extensive right & left side double driving belts for seamless inline box transfer.",
    "features": [
      "Economic Type Semi-automatic extensive & side double belts driving carton sealer",
      "Equipped with extensive and right & left sides double driving belts",
      "Connects with strapping machine, conveyors, or packing equipment to form complete packing line",
      "Customizable for different carton size ranges",
      "Eliminates manual box transfer between sealing and strapping stages"
    ],
    "specs": {
      "System Type": "Sealer + Strapping Combo Line",
      "Drive System": "Right & Left Side Double Belts",
      "Operation": "Semi-Automatic / Turnkey Integration",
      "Carton Range": "Customizable Box Dimensions"
    }
  },
  {
    "id": "pg-scissor-lift",
    "name": "Hydraulic Scissor Lift",
    "category": "inline",
    "appTab": "forming",
    "image": "images/products/PG-_SCIOSSOR_LIFT_p1_img2.png",
    "gallery": [
      "images/products/PG-_SCIOSSOR_LIFT_p1_img2.png",
      "images/products/PG-_SCIOSSOR_LIFT_p2_img2.png",
      "images/products/PG-_SCIOSSOR_LIFT_p2_img3.png"
    ],
    "desc": "Heavy-duty hydraulic scissor lifts engineered for elevating workers and heavy materials. Custom manufactured to customer specifications with capacity ranges from 500kg up to 15,000kg and lift heights from 0.5m to 8m.",
    "features": [
      "Custom engineered up to capacity ranges from 500kg to 15,000 kgs (15 Tons)",
      "Elevating height ranges from 0.5 meter to 8.0 meters for heavy load capacity",
      "Application 1: Loading / Unloading trolleys and pallets from trucks",
      "Application 2: Floor to floor transfer of goods and materials",
      "Application 3: Safe working platform for labor to perform elevated work",
      "Application 4: Lifting high capacity material to desired levels"
    ],
    "specs": {
      "Load Capacity": "500 kg ~ 15,000 kg (Customizable)",
      "Elevating Height": "0.5 mtr ~ 8.0 mtr",
      "Drive System": "Hydraulic Cylinder Platform",
      "Primary Uses": "Truck Loading, Floor Transfer, Elevated Platform"
    }
  },
  {
    "id": "pg-oil-filling",
    "name": "Automatic Oil / Liquid Filling Machine",
    "category": "filling",
    "appTab": "filling",
    "image": "images/products/FILLCAPLABEL_MACHINE_cataloge_p1_img2.png",
    "gallery": [
      "images/products/FILLCAPLABEL_MACHINE_cataloge_p1_img2.png",
      "images/products/FILLCAPLABEL_MACHINE_cataloge_p1_img3.png"
    ],
    "desc": "Packgenics PLC based automatic filling machine for all types of oils including hair oil, lubricant oil, edible oil, etc. Available with 2, 4, 6, 8 filling heads. Includes syringe volume adjustment block, motorized conveyor, filling nozzles, and no-bottle-no-fill arrangement.",
    "features": [
      "PLC based automatic filling machine for hair oil, lubricant oil, edible oil, etc.",
      "Available in 2, 4, 6, 8 filling head configurations",
      "Includes syringe volume adjustment block, motorized conveyor, and filling nozzles",
      "No-bottle-no-fill safety arrangement prevents liquid spillage",
      "Fully automatic lines suitable for daily production of 5,000 to 50,000 bottles per shift",
      "Built to industry standard sanitary specifications"
    ],
    "specs": {
      "Head Options": "2, 4, 6, or 8 Filling Heads",
      "Control System": "PLC Touchscreen Control",
      "Shift Output": "5,000 ~ 50,000 Bottles / Shift",
      "Safety Feature": "No Bottle No Fill Mechanism",
      "Suitable Liquids": "Hair Oil, Edible Oil, Lubricants, Viscous Liquids"
    }
  },
  {
    "id": "pg-15ltr-filling",
    "name": "15 Ltr Oil Filling Machine",
    "category": "filling",
    "appTab": "filling",
    "image": "images/products/FILLCAPLABEL_MACHINE_cataloge_p2_img2.png",
    "gallery": [
      "images/products/FILLCAPLABEL_MACHINE_cataloge_p2_img2.png",
      "images/products/FILLCAPLABEL_MACHINE_cataloge_p2_img3.png"
    ],
    "desc": "High capacity special purpose large volume filling machine built on gear pump technology by Packgenics. Available in automatic and semi-automatic versions for filling volumes from 1 liter to 15 liters.",
    "features": [
      "High capacity special purpose large volume filling machine",
      "Built on latest innovation of gear pump technologies by Packgenics",
      "Filling capacity ranges from 1 Ltr to 15 Ltrs",
      "Available in both automatic and semi-automatic versions",
      "Output range available from 2,000 to 10,000 cans per shift"
    ],
    "specs": {
      "Filling Volume": "1 Ltr ~ 15 Ltrs",
      "Dosing Tech": "Precision Gear Pump Technology",
      "Shift Output": "2,000 ~ 10,000 Cans / Shift",
      "Machine Versions": "Automatic & Semi-Automatic"
    }
  },
  {
    "id": "pg-capping",
    "name": "Automatic ROPP / PLC Capping Machine",
    "category": "filling",
    "appTab": "filling",
    "image": "images/products/FILLCAPLABEL_MACHINE_cataloge_p3_img2.png",
    "gallery": [
      "images/products/FILLCAPLABEL_MACHINE_cataloge_p3_img2.png",
      "images/products/FILLCAPLABEL_MACHINE_cataloge_p3_img3.png"
    ],
    "desc": "Automatic PLC capping machine tested at various levels for ultra-low maintenance. Self-supported on stainless steel legs with height adjustment system. Sturdy welded steel frame completely enclosed in stainless steel sheet with doors for easy servicing.",
    "features": [
      "Automatic PLC controlled bottle capping machine",
      "Rigorously tested at various levels for ultra-low maintenance",
      "Versatile self-supported stainless steel legs with height adjustment system",
      "Precision built sturdy welded steel frame completely enclosed in SS sheet",
      "Convenient access doors facilitate machine servicing and maintenance"
    ],
    "specs": {
      "Capping Type": "ROPP / Screw Cap PLC Auto",
      "Frame Material": "Stainless Steel Enclosed Welded Frame",
      "Leg System": "Height Adjustable Stainless Steel Legs",
      "Service Access": "Stainless Steel Access Doors"
    }
  },
  {
    "id": "pg-labelling",
    "name": "Automatic Sticker Labelling Machine",
    "category": "filling",
    "appTab": "filling",
    "image": "images/products/FILLCAPLABEL_MACHINE_cataloge_p3_img2.png",
    "gallery": [
      "images/products/FILLCAPLABEL_MACHINE_cataloge_p3_img2.png"
    ],
    "desc": "Automatic sticker labelling machine used to apply self-adhesive stickers on bottles and containers. Provides full wrap-around or partial wrap-around look. Highly flexible and quickly adapted to suit various container sizes and shapes.",
    "features": [
      "Applies self-adhesive sticker labels on bottles and containers",
      "Delivers full wrap-around or partial wrap-around look as per requirement",
      "Highly flexible design quickly adapted to suit different sized and shaped containers",
      "High precision label placement with synchronized conveyor speed"
    ],
    "specs": {
      "Label Type": "Self-Adhesive Roll Sticker",
      "Coverage": "Full Wrap-Around & Partial Wrap-Around",
      "Container Adaptability": "Round, Oval, Flat, and Shaped Bottles",
      "Operation": "Fully Automatic Conveyorized"
    }
  },
  {
    "id": "pg-cream-filling",
    "name": "Cream / Jam / Lotion Viscous Liquid Filling Machine",
    "category": "filling",
    "appTab": "filling",
    "image": "images/products/FILLCAPLABEL_MACHINE_cataloge_p4_img2.png",
    "gallery": [
      "images/products/FILLCAPLABEL_MACHINE_cataloge_p4_img2.png"
    ],
    "desc": "Specialized machine used for filling highly viscous liquids and creams such as jams, shampoo, sauce, lotions, and creams. Consists of a square block with pneumatic pin valve for accuracy and a cream loading hopper. Available in 1, 2, 4 heads.",
    "features": [
      "Best suited for filling Jams, Shampoo, Sauces, Creams, and viscous liquids",
      "Precision square block with pneumatic pin valve for maximum filling accuracy",
      "Stainless steel product hopper included for cream loading",
      "Pneumatic pin valve control mechanism",
      "Available in 1, 2, 4 filling head configurations"
    ],
    "specs": {
      "Head Options": "1, 2, or 4 Filling Heads",
      "Valve Control": "Pneumatic Pin Valve Control",
      "Hopper": "Stainless Steel Product Hopper Included",
      "Suitable Products": "Viscous Creams, Jams, Shampoo, Sauces, Lotions"
    }
  },
  {
    "id": "pg-grinder-re16",
    "name": "RE 16\" B Plastic Grinder Machine with Blower",
    "category": "grinder",
    "appTab": "grinder",
    "image": "images/products/_RE_16_WITH_BLOWER_p1_img2.png",
    "gallery": [
      "images/products/_RE_16_WITH_BLOWER_p1_img2.png",
      "images/products/_RE_16_WITH_BLOWER_p3_img2.png",
      "images/products/_RE_16_WITH_BLOWER_p3_img3.png",
      "images/products/_RE_16_WITH_BLOWER_p3_img4.png",
      "images/products/_RE_16_WITH_BLOWER_p3_img5.png",
      "images/products/_RE_16_WITH_BLOWER_p3_img6.png"
    ],
    "desc": "Heavy duty plastic grinder machine model RE 16\" B with blower for grinding PET bottles/jars up to 10L, laminates, film, wrappers, etc. Features 80-100 kgs/hour capacity, continuous duty cycle, 5 alloy blades, D.O.L. starter, and hopper limit switch interlock.",
    "features": [
      "Grinds PET Bottles and Jars up to 10L, Laminates, Film, Wrappers, Plastic scrap",
      "Grinding capacity: 80 - 100 Kgs / Hour (for low density material)",
      "5 Alloy Blades set (3 Rotating, 2 Fixed) with 16\" blade length",
      "Hopper interlocked with limit switch \u2014 machine stops automatically if hopper is opened",
      "D.O.L. Starter up to 16\" (Star Delta starter for 20\" to 30\" models)",
      "Continuous industrial duty cycle",
      "Equipped with pneumatic blower for auto material transport",
      "Customized mesh size (15mm standard)"
    ],
    "specs": {
      "Model": "RE 16\" B (With Blower)",
      "Power Req": "10 + 2 HP",
      "Capacity/Hour": "80 - 100 Kgs (Low Density)",
      "Mesh Size": "15 MM (Customized)",
      "No of Blades": "5 Blades (3 Rotating, 2 Fixed)",
      "Throat Size": "16\" X 16\"",
      "Length of Blades": "16\"",
      "Machine Weight": "1076 Kgs (Approx)",
      "Dimensions": "L 99\" X W 78\" X H 95\"",
      "Duty Cycle": "Continuous"
    },
    "terms": {
      "Basic Rate": "Rs. 3,75,000.00",
      "Cost of Spare Blades": "Rs. 25,000.00",
      "Wooden Packing Charges": "Rs. 12,500.00",
      "GST": "18% Extra",
      "Freight": "Rs. 5,000.00 (Ex-Mumbai)",
      "Delivery": "3 Weeks",
      "Payment Terms": "50% Advance, 40% Before delivery & trial, 10% after commissioning",
      "Installation Charges": "Rs. 22,000.00"
    }
  }
];

/* ── Helper: Category Label Mapper ── */
function getCatLabel(cat) {
  const map = {
    erectors: 'Carton Erectors',
    sealers: 'Carton Sealers',
    strapping: 'Strapping Machines',
    inline: 'Inline Systems & Lifts',
    filling: 'Filling / Capping / Labelling',
    grinder: 'Plastic Grinder'
  };
  return map[cat] || cat;
}

/* ── Inquiry Quote Cart ── */
class Cart {
  constructor() {
    this.items = JSON.parse(localStorage.getItem('stgpacs_cart') || '[]');
  }
  save() {
    localStorage.setItem('stgpacs_cart', JSON.stringify(this.items));
    this._updateUI();
  }
  add(id) {
    const p = PRODUCTS.find(x => x.id === id);
    if (!p) return;
    const ex = this.items.find(x => x.id === id);
    if (ex) { ex.qty += 1; } else { this.items.push({ id, name: p.name, image: p.image, qty: 1 }); }
    this.save();
    showToast(`${p.name} added to inquiry.`);
  }
  remove(id) {
    this.items = this.items.filter(x => x.id !== id);
    this.save();
  }
  changeQty(id, delta) {
    const item = this.items.find(x => x.id === id);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) this.remove(id); else this.save();
  }
  get count() { return this.items.reduce((s, x) => s + x.qty, 0); }
  _updateUI() {
    document.querySelectorAll('.rp-badge, .header-cart-badge').forEach(el => {
      el.textContent = this.count;
      el.style.display = this.count > 0 ? 'flex' : 'none';
    });
    const container = document.getElementById('inquiry-drawer-items');
    if (container) this._renderDrawer(container);
    const pageList = document.getElementById('inquiry-page-items');
    if (pageList) this._renderPageList(pageList);
  }
  _renderDrawer(el) {
    if (!this.items.length) {
      el.innerHTML = '<div class="inquiry-empty">Your inquiry list is empty.<br>Browse the catalog to add machinery.</div>';
      return;
    }
    el.innerHTML = this.items.map(item => `
      <div class="inquiry-item">
        <img src="${item.image || 'images/hero-bg.png'}" alt="${item.name}" class="inquiry-item-img" onerror="this.src='images/hero-bg.png'">
        <div class="inquiry-item-info">
          <div class="inquiry-item-name">${item.name}</div>
          <div class="inquiry-item-qty">
            <button class="qty-btn" onclick="cart.changeQty('${item.id}',-1)">−</button>
            <span class="qty-num">${item.qty}</span>
            <button class="qty-btn" onclick="cart.changeQty('${item.id}',1)">+</button>
          </div>
        </div>
        <span class="inquiry-item-remove" onclick="cart.remove('${item.id}')" title="Remove">✕</span>
      </div>`).join('');
  }
  _renderPageList(el) {
    if (!this.items.length) {
      el.innerHTML = '<div style="color:var(--text-light);padding:20px 0;font-size:0.9rem;">No machinery items added yet. <a href="products.html" style="color:var(--blue-link);">Browse product catalog →</a></div>';
      const btn = document.getElementById('submit-inquiry-btn');
      if (btn) btn.disabled = true;
      return;
    }
    el.innerHTML = this.items.map(item => `
      <div class="ics-item">
        <span class="ics-item-name">${item.name}</span>
        <div class="ics-item-qty-ctrl">
          <button class="qty-btn" onclick="cart.changeQty('${item.id}',-1)">−</button>
          <span class="qty-num">${item.qty}</span>
          <button class="qty-btn" onclick="cart.changeQty('${item.id}',1)">+</button>
        </div>
        <span class="ics-remove" onclick="cart.remove('${item.id}')" title="Remove">✕</span>
      </div>`).join('');
    const btn = document.getElementById('submit-inquiry-btn');
    if (btn) btn.disabled = false;
  }
}
const cart = new Cart();

/* ── Toast Notification ── */
function showToast(msg) {
  document.querySelectorAll('.toast').forEach(t => t.remove());
  const t = document.createElement('div');
  t.className = 'toast';
  t.innerHTML = `<span style="color:var(--red);font-size:1.1rem;font-weight:bold;">✓</span> ${msg}`;
  document.body.appendChild(t);
  setTimeout(() => {
    t.style.opacity = '0';
    t.style.transform = 'translateY(10px)';
    t.style.transition = 'all 0.3s';
    setTimeout(() => t.remove(), 300);
  }, 3000);
}

/* ── Product Detail Modal Engine ── */
function openProductModal(productId) {
  const p = PRODUCTS.find(x => x.id === productId);
  if (!p) return;

  let modalWrap = document.getElementById('product-modal-wrap');
  if (!modalWrap) {
    modalWrap = document.createElement('div');
    modalWrap.id = 'product-modal-wrap';
    modalWrap.className = 'product-modal-wrap';
    document.body.appendChild(modalWrap);
  }

  const galleryList = (p.gallery && p.gallery.length) ? p.gallery : [p.image || 'images/hero-bg.png'];

  modalWrap.innerHTML = `
    <div class="product-modal-backdrop" onclick="closeProductModal()"></div>
    <div class="product-modal-box">
      <button class="product-modal-close" onclick="closeProductModal()" aria-label="Close modal">✕</button>

      <!-- Breadcrumbs -->
      <nav class="pd-breadcrumbs" aria-label="Breadcrumb">
        <a href="index.html">HOME</a> &gt;
        <a href="products.html">SOLUTIONS</a> &gt;
        <a href="products.html?cat=${p.category}">${getCatLabel(p.category).toUpperCase()}</a> &gt;
        <span>${p.name.toUpperCase()}</span>
      </nav>

      <div class="pd-modal-content">
        <!-- Gallery Column -->
        <div class="pd-gallery-col">
          <div class="pd-main-img-box">
            <img id="pd-modal-main-img" src="${galleryList[0]}" alt="${p.name}" onerror="this.src='images/hero-bg.png'">
          </div>
          ${galleryList.length > 1 ? `
          <div class="pd-modal-thumbs">
            ${galleryList.map((img, idx) => `
              <img class="pd-modal-thumb ${idx === 0 ? 'active' : ''}" src="${img}" alt="${p.name} view ${idx+1}" onerror="this.src='images/hero-bg.png'" onclick="switchModalGallery(this, '${img}')">
            `).join('')}
          </div>` : ''}
        </div>

        <!-- Info Column -->
        <div class="pd-info-col">
          <div class="pd-modal-cat-badge">${getCatLabel(p.category)}</div>
          <h2 class="pd-modal-title">${p.name}</h2>
          <p class="pd-modal-desc">${p.desc}</p>

          ${(p.features && p.features.length) ? `
          <div class="pd-modal-section">
            <h3 class="pd-modal-subheading">Key Features &amp; Highlights</h3>
            <ul class="pd-modal-features">
              ${p.features.map(f => `<li><span class="pd-check">✓</span> ${f}</li>`).join('')}
            </ul>
          </div>` : ''}

          <!-- Specs Table -->
          <div class="pd-modal-section">
            <h3 class="pd-modal-subheading">Technical Specifications</h3>
            <table class="pd-modal-specs-table">
              <tbody>
                ${Object.entries(p.specs).map(([k, v]) => `
                  <tr>
                    <th>${k}</th>
                    <td>${v}</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>

          ${(p.terms && Object.keys(p.terms).length) ? `
          <div class="pd-modal-section">
            <h3 class="pd-modal-subheading">Commercial &amp; Pricing Terms</h3>
            <table class="pd-modal-specs-table pd-terms-table">
              <tbody>
                ${Object.entries(p.terms).map(([k, v]) => `
                  <tr>
                    <th>${k}</th>
                    <td>${v}</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>` : ''}

          <!-- Action Controls -->
          <div class="pd-modal-actions">
            <button class="pd-modal-add-btn" onclick="cart.add('${p.id}')">+ Add to Quote Inquiry</button>
            <a href="product-detail.html?id=${encodeURIComponent(p.id)}" class="pd-modal-full-btn">View Full Product Page →</a>
          </div>
        </div>
      </div>
    </div>
  `;

  modalWrap.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function switchModalGallery(thumbEl, src) {
  const mainImg = document.getElementById('pd-modal-main-img');
  if (mainImg) mainImg.src = src;
  document.querySelectorAll('.pd-modal-thumb').forEach(t => t.classList.remove('active'));
  thumbEl.classList.add('active');
}

function closeProductModal() {
  const modalWrap = document.getElementById('product-modal-wrap');
  if (modalWrap) {
    modalWrap.classList.remove('open');
    document.body.style.overflow = '';
  }
}

/* ── DOM Ready Initializations ── */
document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  cart._updateUI();

  // Attach theme toggle button click handlers
  document.querySelectorAll('#theme-toggle').forEach(btn => {
    btn.addEventListener('click', toggleTheme);
  });

  /* Sticky header */
  const header = document.querySelector('header');
  window.addEventListener('scroll', () => {
    header?.classList.toggle('scrolled', window.scrollY > 20);
  }, { passive: true });

  /* Mobile nav drawer */
  const menuToggle = document.getElementById('mobile-toggle');
  const menuOverlay = document.getElementById('menu-overlay');
  const menuDrawer = document.getElementById('menu-drawer');
  const menuClose = document.getElementById('menu-drawer-close');

  const openMenu = () => { menuOverlay?.classList.add('open'); menuDrawer?.classList.add('open'); };
  const closeMenu = () => { menuOverlay?.classList.remove('open'); menuDrawer?.classList.remove('open'); };

  menuToggle?.addEventListener('click', openMenu);
  menuClose?.addEventListener('click', closeMenu);
  menuOverlay?.addEventListener('click', closeMenu);
  document.getElementById('rp-menu-btn')?.addEventListener('click', openMenu);

  /* Inquiry Drawer */
  const inquiryDrawer = document.getElementById('inquiry-drawer');
  const inquiryOverlay = document.getElementById('inquiry-overlay');
  const openInquiryDrawer = () => {
    inquiryDrawer?.classList.add('open');
    inquiryOverlay?.classList.add('open');
    cart._updateUI();
  };
  const closeInquiryDrawer = () => {
    inquiryDrawer?.classList.remove('open');
    inquiryOverlay?.classList.remove('open');
  };

  document.getElementById('rp-inquiry-btn')?.addEventListener('click', openInquiryDrawer);
  document.getElementById('inquiry-drawer-close')?.addEventListener('click', closeInquiryDrawer);
  inquiryOverlay?.addEventListener('click', (e) => { if (e.target === inquiryOverlay) closeInquiryDrawer(); });

  /* Search Modal */
  const searchWrap = document.getElementById('search-modal-wrap');
  const searchInput = document.getElementById('search-input');
  const searchResultsList = document.getElementById('search-results-list');

  const openSearch = () => { searchWrap?.classList.add('open'); setTimeout(() => searchInput?.focus(), 80); renderSearch(''); };
  const closeSearch = () => searchWrap?.classList.remove('open');

  document.getElementById('search-btn')?.addEventListener('click', openSearch);
  searchWrap?.addEventListener('click', e => { if (e.target === searchWrap) closeSearch(); });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      closeSearch();
      closeMenu();
      closeInquiryDrawer();
      closeProductModal();
    }
  });

  searchInput?.addEventListener('input', () => renderSearch(searchInput.value));

  function renderSearch(query) {
    if (!searchResultsList) return;
    if (!query.trim()) {
      searchResultsList.innerHTML = '<div class="search-empty">Type to search STG Pacs machinery…</div>';
      return;
    }
    const q = query.toLowerCase();
    const matches = PRODUCTS.filter(p => p.name.toLowerCase().includes(q) || p.desc.toLowerCase().includes(q) || getCatLabel(p.category).toLowerCase().includes(q));
    if (!matches.length) {
      searchResultsList.innerHTML = `<div class="search-empty">No products found for "<strong>${query}</strong>"</div>`;
      return;
    }
    searchResultsList.innerHTML = matches.map(p => `
      <div class="search-result-item" onclick="openProductModal('${p.id}')">
        <img src="${p.image || 'images/hero-bg.png'}" alt="${p.name}" class="search-result-img" onerror="this.src='images/hero-bg.png'">
        <div>
          <div class="search-result-name">${p.name}</div>
          <div class="search-result-cat">${getCatLabel(p.category).toUpperCase()}</div>
        </div>
      </div>`).join('');
  }

  /* Hero Slideshow */
  const slides = document.querySelectorAll('.hero-slide');
  const dotLabels = document.querySelectorAll('.hero-dot-label');
  if (slides.length) {
    let current = 0;
    setInterval(() => {
      slides[current].classList.remove('active');
      dotLabels[current]?.classList.remove('active');
      current = (current + 1) % slides.length;
      slides[current].classList.add('active');
      dotLabels[current]?.classList.add('active');
    }, 5000);
  }

  /* Product Solution Section Tabs on Homepage */
  const psCatItems = document.querySelectorAll('.ps-cat-item');
  const psPanels = document.querySelectorAll('.ps-panel');
  psCatItems.forEach(item => {
    item.addEventListener('click', () => {
      psCatItems.forEach(i => i.classList.remove('active'));
      psPanels.forEach(p => p.classList.remove('active'));
      item.classList.add('active');
      const target = item.dataset.cat;
      document.querySelector(`.ps-panel[data-cat="${target}"]`)?.classList.add('active');
    });
  });

  /* Application Solutions Tabs on Homepage */
  const appTabs = document.querySelectorAll('.app-tab');
  const appPanels = document.querySelectorAll('.app-panel');
  appTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      appTabs.forEach(t => t.classList.remove('active'));
      appPanels.forEach(p => p.classList.remove('active'));
      tab.classList.add('active');
      document.querySelector(`.app-panel[data-tab="${tab.dataset.tab}"]`)?.classList.add('active');
    });
  });

   /* Catalog Page Renderer */
   const catalogGrid = document.getElementById('catalog-grid');
   if (catalogGrid) {
     const catalogSearch = document.getElementById('catalog-search-input');
     const filterChecks = document.querySelectorAll('.cat-filter');
     const indChecks = document.querySelectorAll('.ind-filter');
     const urlParams = new URLSearchParams(location.search);
     const urlQ = urlParams.get('q') || '';
     const urlCat = urlParams.get('cat') || '';
     const urlIndustry = urlParams.get('industry') || '';

     if (urlCat) {
       filterChecks.forEach(c => {
         if (c.value === urlCat) c.checked = true;
       });
     }

     if (urlIndustry) {
       indChecks.forEach(c => {
         if (c.value === urlIndustry) c.checked = true;
       });
     }

     const renderCatalog = () => {
       const query = (catalogSearch?.value || '').toLowerCase();
       const active = [...filterChecks].filter(c => c.checked).map(c => c.value);
       const activeInd = [...indChecks].filter(c => c.checked).map(c => c.value);

       const filtered = PRODUCTS.filter(p => {
         const matchQ = !query || p.name.toLowerCase().includes(query) || p.desc.toLowerCase().includes(query);
         const matchCat = !active.length || active.includes(p.category);
         const matchInd = !activeInd.length || (p.industries && p.industries.some(i => activeInd.includes(i)));
         return matchQ && matchCat && matchInd;
       });

       if (!filtered.length) {
         catalogGrid.innerHTML = '<div style="grid-column:1/-1;text-align:center;padding:60px;color:var(--text-light);">No products match the selected criteria.</div>';
         return;
       }

       catalogGrid.innerHTML = filtered.map(p => `
         <div class="product-card" id="pc-${p.id}">
           <div class="product-card-img" onclick="openProductModal('${p.id}')">
             <img src="${p.image || 'images/hero-bg.png'}" alt="${p.name}" onerror="this.src='images/hero-bg.png'">
             <span class="product-card-badge">${getCatLabel(p.category)}</span>
           </div>
           <div class="product-card-body">
             <div class="product-card-name" onclick="openProductModal('${p.id}')">${p.name}</div>
             <div class="product-card-desc">${p.desc}</div>
             ${(p.features && p.features.length) ? `
             <ul class="product-features-list">
               ${p.features.slice(0, 3).map(f => `<li>${f}</li>`).join('')}
             </ul>` : ''}
             <div class="product-specs-mini">
               ${Object.entries(p.specs).slice(0, 4).map(([k, v]) => `
               <div>
                 <div class="spec-mini-label">${k}</div>
                 <div class="spec-mini-val">${v}</div>
               </div>`).join('')}
             </div>
           </div>
           <div class="product-card-actions">
             <button class="btn-view-details" onclick="openProductModal('${p.id}')">View Complete Info</button>
             <button class="btn-add-inquiry" onclick="cart.add('${p.id}')">+ Add to Inquiry</button>
           </div>
         </div>`).join('');
     };

     catalogSearch?.addEventListener('input', renderCatalog);
     filterChecks.forEach(c => c.addEventListener('change', renderCatalog));
     indChecks.forEach(c => c.addEventListener('change', renderCatalog));

     if (urlQ && catalogSearch) {
       catalogSearch.value = urlQ;
     }
     renderCatalog();

    /* Sidebar accordions */
    document.querySelectorAll('.sidebar-group-header').forEach(h => {
      h.addEventListener('click', () => {
        const sub = h.nextElementSibling;
        const isOpen = h.classList.contains('open');
        document.querySelectorAll('.sidebar-group-header').forEach(x => x.classList.remove('open'));
        document.querySelectorAll('.sidebar-sub').forEach(x => x.classList.remove('open'));
        if (!isOpen) { h.classList.add('open'); sub?.classList.add('open'); }
      });
    });
    document.querySelector('.sidebar-group-header')?.click();
  }

  /* Single Product Detail Page Handler (`product-detail.html`) */
  const pdRoot = document.getElementById('product-detail-root');
  if (pdRoot) {
    const urlParams = new URLSearchParams(location.search);
    const pdId = urlParams.get('id') || 'pg-sa01';
    const p = PRODUCTS.find(x => x.id === pdId) || PRODUCTS[0];

    if (p) {
      document.title = `${p.name} | STG Pacs Packaging Machinery`;
      const galleryImgs = (p.gallery && p.gallery.length) ? p.gallery : [p.image || 'images/hero-bg.png'];

      pdRoot.innerHTML = `
        <div class="pd-page-header">
          <div class="container">
            <nav class="pd-breadcrumbs" aria-label="Breadcrumb">
              <a href="index.html">HOME</a> &gt;
              <a href="products.html">SOLUTIONS</a> &gt;
              <a href="products.html?cat=${p.category}">${getCatLabel(p.category).toUpperCase()}</a> &gt;
              <span>${p.name.toUpperCase()}</span>
            </nav>
          </div>
        </div>

        <section class="pd-hero-section">
          <div class="container pd-grid-2">
            <!-- Left: Gallery -->
            <div class="pd-gallery">
              <div class="pd-main-img-box">
                <img id="pd-main-img" src="${galleryImgs[0]}" alt="${p.name}" onerror="this.src='images/hero-bg.png'">
              </div>
              ${galleryImgs.length > 1 ? `
              <div class="pd-thumb-row">
                ${galleryImgs.map((src, i) => `
                  <img class="pd-thumb ${i === 0 ? 'active' : ''}" src="${src}" alt="${p.name} view ${i+1}" onerror="this.src='images/hero-bg.png'" onclick="document.getElementById('pd-main-img').src=this.src;document.querySelectorAll('.pd-thumb').forEach(t=>t.classList.remove('active'));this.classList.add('active');">
                `).join('')}
              </div>` : ''}
            </div>

            <!-- Right: Info -->
            <div class="pd-info">
              <div class="pd-cat-badge">${getCatLabel(p.category)}</div>
              <h1 class="pd-title">${p.name}</h1>
              <p class="pd-desc">${p.desc}</p>

              ${(p.features && p.features.length) ? `
              <div class="pd-features-box">
                <h3 class="pd-section-title">Key Features &amp; Highlights</h3>
                <ul class="pd-features-list">
                  ${p.features.map(f => `<li><span class="pd-check">✓</span> ${f}</li>`).join('')}
                </ul>
              </div>` : ''}

              <div class="pd-actions">
                <button class="btn-add-inquiry pd-btn-inquiry" onclick="cart.add('${p.id}')">+ Add to Inquiry</button>
                <a href="contact.html" class="pd-btn-contact">Request Quote &amp; Specification Sheet</a>
              </div>
            </div>
          </div>
        </section>

        <!-- Specs Table Section -->
        <section class="pd-specs-section">
          <div class="container">
            <h2 class="pd-section-title pd-specs-heading">Technical Specifications</h2>
            <div class="pd-specs-table-wrap">
              <table class="pd-specs-table">
                <tbody>
                  ${Object.entries(p.specs).map(([k, v]) => `
                    <tr>
                      <th>${k}</th>
                      <td>${v}</td>
                    </tr>`).join('')}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        ${(p.terms && Object.keys(p.terms).length) ? `
        <section class="pd-specs-section pd-terms-section">
          <div class="container">
            <h2 class="pd-section-title pd-specs-heading">Commercial Terms &amp; Pricing Details</h2>
            <div class="pd-specs-table-wrap">
              <table class="pd-specs-table pd-terms-table">
                <tbody>
                  ${Object.entries(p.terms).map(([k, v]) => `
                    <tr>
                      <th>${k}</th>
                      <td>${v}</td>
                    </tr>`).join('')}
                </tbody>
              </table>
            </div>
          </div>
        </section>` : ''}

        <!-- Related Products -->
        <section class="pd-related-section">
          <div class="container">
            <h2 class="pd-section-title">Related Machinery Solutions</h2>
            <div class="pd-related-grid">
              ${PRODUCTS.filter(x => x.category === p.category && x.id !== p.id).slice(0, 4).map(r => `
                <a class="pd-related-card" href="product-detail.html?id=${encodeURIComponent(r.id)}">
                  <div class="pd-related-img-wrap">
                    <img src="${r.image || 'images/hero-bg.png'}" alt="${r.name}" onerror="this.src='images/hero-bg.png'">
                  </div>
                  <div class="pd-related-name">${r.name}</div>
                </a>`).join('')}
            </div>
          </div>
        </section>
      `;
    }
  }

  /* Inquiry Form Handler */
  const inquiryForm = document.getElementById('inquiry-form');
  if (inquiryForm) {
    cart._updateUI();
    inquiryForm.addEventListener('submit', e => {
      e.preventDefault();
      const name = document.getElementById('inq-name').value;
      inquiryForm.closest('.inquiry-form-box').innerHTML = `
        <div class="success-msg">
          <div class="success-icon-wrap">✓</div>
          <h3>Inquiry Submitted!</h3>
          <p>Thank you, <strong>${name}</strong>. Your machine inquiry has been logged.<br>
          An STG Pacs sales engineer will contact you shortly with a tailored quote.</p>
          <a href="index.html" style="display:inline-block;margin-top:24px;padding:11px 28px;background:var(--red);color:#fff;font-family:var(--font-cond);font-weight:800;font-size:0.88rem;letter-spacing:0.08em;text-transform:uppercase;">← Back to Home</a>
        </div>`;
      cart.items = [];
      cart.save();
    });
  }

  /* Contact Form Handler */
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', e => {
      e.preventDefault();
      contactForm.closest('.contact-form-box').innerHTML = `
        <div class="success-msg">
          <div class="success-icon-wrap">✓</div>
          <h3>Message Sent!</h3>
          <p>Thank you for reaching out. Our team will respond to your message within 1 business day.</p>
          <a href="index.html" style="display:inline-block;margin-top:24px;padding:11px 28px;background:var(--red);color:#fff;font-family:var(--font-cond);font-weight:800;font-size:0.88rem;letter-spacing:0.08em;text-transform:uppercase;">← Back to Home</a>
        </div>`;
    });
  }
});
