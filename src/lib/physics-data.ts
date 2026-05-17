// AS Level Physics 9702 - Complete Revision Data

export interface Formula {
  name: string;
  formula: string;
  units?: string;
  notes?: string;
}

export interface Definition {
  term: string;
  definition: string;
}

export interface SubTopic {
  title: string;
  content: string[];
  keyPoints?: string[];
}

export interface Topic {
  id: string;
  number: number;
  title: string;
  icon: string;
  color: string;
  subtopics: SubTopic[];
  formulas: Formula[];
  definitions: Definition[];
  examTips?: string[];
}

export interface ExamTip {
  category: string;
  tips: string[];
}

export const topics: Topic[] = [
  {
    id: "physical-quantities",
    number: 1,
    title: "Physical Quantities & Units",
    icon: "Ruler",
    color: "emerald",
    subtopics: [
      {
        title: "Base Quantities & SI Units",
        content: [
          "There are 7 base quantities in the SI system: mass (kg), length (m), time (s), electric current (A), thermodynamic temperature (K), amount of substance (mol), luminous intensity (cd).",
          "All other physical quantities are derived from these base quantities.",
          "A base quantity is one that cannot be expressed in terms of other physical quantities.",
          "A derived quantity is one that can be expressed as a combination of base quantities."
        ],
        keyPoints: [
          "Know ALL 7 base quantities and their units",
          "Derived units can be expressed in terms of base units (e.g., N = kg·m·s⁻²)",
          "Prefixes: T(10¹²), G(10⁹), M(10⁶), k(10³), m(10⁻³), μ(10⁻⁶), n(10⁻⁹), p(10⁻¹²)"
        ]
      },
      {
        title: "Homogeneity of Equations",
        content: [
          "The homogeneity of physical equations means that the units on both sides of an equation must be the same.",
          "This is used to check whether an equation could be correct (though it cannot prove correctness).",
          "Example: v = u + at → m/s = m/s + (m/s²)(s) = m/s ✓",
          "Dimensional analysis uses base dimensions [M], [L], [T], [I], [Θ], [N], [J] to check equations."
        ],
        keyPoints: [
          "Always check dimensional consistency in derived equations",
          "Cannot check numerical constants (they are dimensionless)",
          "Use [M][L][T] notation for dimensional analysis"
        ]
      },
      {
        title: "Errors & Uncertainties",
        content: [
          "Systematic errors affect ALL readings by the same amount (e.g., zero error on a meter). They shift all values in one direction.",
          "Random errors cause readings to be scattered about the true value. They can be reduced by taking repeats and calculating a mean.",
          "Absolute uncertainty: the actual uncertainty with units (e.g., ±0.2 cm).",
          "Fractional/Percentage uncertainty: (uncertainty / measured value) × 100%.",
          "When multiplying/dividing quantities, ADD percentage uncertainties.",
          "When adding/subtracting quantities, ADD absolute uncertainties."
        ],
        keyPoints: [
          "Systematic ≠ Random - know the difference!",
          "For y = x², % uncertainty in y = 2 × % uncertainty in x",
          "For y = xⁿ, % uncertainty in y = n × % uncertainty in x",
          "Always quote final answer to same SF as the uncertainty",
          "Uncertainty in gradient: draw worst-fit lines, find Δm/m"
        ]
      }
    ],
    formulas: [
      { name: "Percentage Uncertainty", formula: "(Δx / x) × 100%", notes: "For single measurements" },
      { name: "Combined Uncertainty (Addition)", formula: "Δz = Δx + Δy", notes: "When z = x + y or z = x - y" },
      { name: "Combined Uncertainty (Multiplication)", formula: "Δz/z = Δx/x + Δy/y", notes: "When z = x × y or z = x/y" },
      { name: "Power Rule Uncertainty", formula: "Δz/z = n × (Δx/x)", notes: "When z = xⁿ" }
    ],
    definitions: [
      { term: "Systematic Error", definition: "An error that affects all readings by the same amount, caused by a flaw in the experimental setup or instrument." },
      { term: "Random Error", definition: "An error that causes readings to be scattered about the true value, unpredictable and varying in magnitude and direction." },
      { term: "Precision", definition: "The degree to which repeated measurements under unchanged conditions show the same results (small random error)." },
      { term: "Accuracy", definition: "How close a measured value is to the true value (small systematic error)." },
      { term: "Uncertainty", definition: "The range within which the true value is likely to lie, estimated from the spread of repeated readings." },
      { term: "Scalar Quantity", definition: "A physical quantity that has magnitude only." },
      { term: "Vector Quantity", definition: "A physical quantity that has both magnitude and direction." }
    ],
    examTips: [
      "Always state whether an error is systematic or random with a clear reason",
      "When asked to improve precision, suggest taking repeats and calculating mean",
      "For uncertainty in a gradient, always mention drawing lines of best and worst fit"
    ]
  },
  {
    id: "kinematics",
    number: 2,
    title: "Kinematics",
    icon: "Move",
    color: "amber",
    subtopics: [
      {
        title: "Displacement, Speed, Velocity & Acceleration",
        content: [
          "Displacement is distance in a given direction (vector). Distance is scalar.",
          "Speed is the rate of change of distance (scalar). Velocity is rate of change of displacement (vector).",
          "Acceleration is the rate of change of velocity: a = Δv/Δt.",
          "Average speed = total distance / total time. Average velocity = total displacement / total time.",
          "Instantaneous velocity is the gradient of a displacement-time graph at a point.",
          "Instantaneous acceleration is the gradient of a velocity-time graph at a point."
        ],
        keyPoints: [
          "Know the difference between scalar and vector equivalents",
          "Gradient of s-t graph = velocity; gradient of v-t graph = acceleration",
          "Area under v-t graph = displacement"
        ]
      },
      {
        title: "Equations of Motion (SUVAT)",
        content: [
          "The five equations of uniformly accelerated motion (constant acceleration):",
          "v = u + at",
          "s = ut + ½at²",
          "v² = u² + 2as",
          "s = ½(u + v)t",
          "s = vt - ½at²",
          "These equations ONLY apply when acceleration is CONSTANT.",
          "For objects in free fall, use g ≈ 9.81 m/s² (or 10 m/s² as specified).",
          "Air resistance is often ignored in basic calculations."
        ],
        keyPoints: [
          "Choose the equation that doesn't include the unknown variable",
          "Always define positive direction (up or down for vertical motion)",
          "For projectile motion: resolve into horizontal and vertical components independently",
          "Horizontal velocity is constant (no acceleration); vertical acceleration = g"
        ]
      },
      {
        title: "Projectile Motion",
        content: [
          "A projectile follows a parabolic path under the influence of gravity alone.",
          "Horizontal motion: uniform velocity (no acceleration if air resistance is neglected).",
          "Vertical motion: uniformly accelerated with a = -g.",
          "The two components are INDEPENDENT of each other.",
          "At maximum height, vertical velocity = 0, but horizontal velocity is unchanged.",
          "Time of flight depends only on vertical component of velocity.",
          "Range = horizontal velocity × time of flight."
        ],
        keyPoints: [
          "Resolve initial velocity: vₓ = v₀cosθ, vᵧ = v₀sinθ",
          "Use vertical motion to find time, then horizontal for range",
          "At max height: vᵧ = 0, t(up) = v₀sinθ/g",
          "Range is max when θ = 45° (for same initial speed)"
        ]
      },
      {
        title: "Graphs of Motion",
        content: [
          "Displacement-time graph: gradient = velocity, curved = accelerating",
          "Velocity-time graph: gradient = acceleration, area under = displacement",
          "Acceleration-time graph: area under = change in velocity",
          "For non-uniform acceleration, use graphical methods (counting squares or integration)."
        ],
        keyPoints: [
          "Be careful: curved s-t graph means CHANGING velocity",
          "Deceleration is just negative acceleration on v-t graph",
          "Area under curve must account for positive and negative areas"
        ]
      }
    ],
    formulas: [
      { name: "Velocity", formula: "v = Δs / Δt", units: "m/s" },
      { name: "Acceleration", formula: "a = Δv / Δt", units: "m/s²" },
      { name: "SUVAT 1", formula: "v = u + at" },
      { name: "SUVAT 2", formula: "s = ut + ½at²" },
      { name: "SUVAT 3", formula: "v² = u² + 2as" },
      { name: "SUVAT 4", formula: "s = ½(u + v)t" },
      { name: "SUVAT 5", formula: "s = vt - ½at²" },
      { name: "Free Fall", formula: "v = gt, h = ½gt²", notes: "When dropped from rest" }
    ],
    definitions: [
      { term: "Displacement", definition: "The distance moved in a particular direction from a reference point." },
      { term: "Velocity", definition: "The rate of change of displacement." },
      { term: "Acceleration", definition: "The rate of change of velocity." },
      { term: "Free Fall", definition: "The motion of an object under the influence of gravity only, with no other forces acting." },
      { term: "Terminal Velocity", definition: "The constant maximum velocity reached by a falling object when the driving force equals the resistive force." }
    ],
    examTips: [
      "Define positive direction clearly when solving problems",
      "For projectile questions, treat horizontal and vertical motion SEPARATELY",
      "Show all working with SUVAT - examiners check the method even if answer is wrong"
    ]
  },
  {
    id: "dynamics",
    number: 3,
    title: "Dynamics",
    icon: "ArrowRight",
    color: "rose",
    subtopics: [
      {
        title: "Newton's Laws of Motion",
        content: [
          "Newton's First Law: An object will remain at rest or continue moving at constant velocity unless acted upon by a resultant (net) external force.",
          "Newton's Second Law: The resultant force acting on an object is equal to the rate of change of momentum. F = ma (when mass is constant).",
          "Newton's Third Law: When two objects interact, they exert equal and opposite forces on each other. These forces act on DIFFERENT objects, are the same type, and act along the same line.",
          "The weight of an object: W = mg, where g ≈ 9.81 N/kg."
        ],
        keyPoints: [
          "F = ma only when mass is constant (not for rockets losing fuel)",
          "Third law pairs must be: same type, same magnitude, opposite direction, on different bodies",
          "For equilibrium: resultant force = 0 (all forces balance)"
        ]
      },
      {
        title: "Momentum",
        content: [
          "Linear momentum p = mv (vector quantity). Unit: kg·m/s.",
          "The principle of conservation of momentum: total momentum before collision = total momentum after collision, provided no external forces act.",
          "Newton's Second Law in terms of momentum: F = Δp/Δt.",
          "Impulse = FΔt = Δp (change in momentum).",
          "Impulse equals the area under a force-time graph.",
          "In collisions: elastic → KE conserved; inelastic → KE not conserved (but momentum IS always conserved)."
        ],
        keyPoints: [
          "Momentum is ALWAYS conserved in a closed system",
          "Kinetic energy is only conserved in perfectly elastic collisions",
          "For explosions: total momentum before = 0 = total momentum after",
          "Impulse = Force × Time = Change in momentum"
        ]
      },
      {
        title: "Collisions",
        content: [
          "Elastic collision: both momentum and kinetic energy are conserved.",
          "Inelastic collision: momentum is conserved but kinetic energy is NOT (some KE converts to heat/sound/deformation).",
          "Perfectly inelastic collision: objects stick together after collision.",
          "To solve collision problems: apply conservation of momentum in one direction."
        ],
        keyPoints: [
          "Always state 'momentum is conserved' in collision questions",
          "For 2D collisions, conserve momentum in each direction separately",
          "If asked to determine collision type, calculate total KE before and after"
        ]
      }
    ],
    formulas: [
      { name: "Force (Newton's 2nd)", formula: "F = ma", units: "N = kg·m/s²" },
      { name: "Weight", formula: "W = mg", units: "N" },
      { name: "Momentum", formula: "p = mv", units: "kg·m/s" },
      { name: "Impulse", formula: "J = FΔt = Δp", units: "N·s" },
      { name: "Newton's 2nd (Momentum)", formula: "F = Δp / Δt" },
      { name: "Kinetic Energy", formula: "KE = ½mv²", units: "J" }
    ],
    definitions: [
      { term: "Mass", definition: "A measure of the amount of matter in an object. It is a scalar quantity and is measured in kilograms (kg)." },
      { term: "Weight", definition: "The gravitational force acting on an object. W = mg. It is a vector quantity measured in newtons (N)." },
      { term: "Momentum", definition: "The product of an object's mass and velocity. p = mv. It is a vector quantity." },
      { term: "Impulse", definition: "The product of force and the time for which the force acts. Impulse = FΔt = change in momentum." },
      { term: "Newton's Third Law Pair", definition: "Two forces that are equal in magnitude, opposite in direction, of the same type, and act on two different interacting objects." }
    ],
    examTips: [
      "In momentum questions, always define positive direction",
      "For Newton's Third Law, always specify what the two forces act ON",
      "When comparing collisions, calculate both total momentum and total KE"
    ]
  },
  {
    id: "forces",
    number: 4,
    title: "Forces, Density & Pressure",
    icon: "Weight",
    color: "violet",
    subtopics: [
      {
        title: "Types of Forces",
        content: [
          "Gravitational force: attraction between masses. Weight = mg.",
          "Normal contact force (reaction force): perpendicular to the surface of contact.",
          "Friction: opposes relative motion between surfaces. Static friction prevents motion; kinetic friction opposes sliding.",
          "Drag (air resistance): opposes motion through a fluid. Increases with speed.",
          "Tension: pulling force in a string, rope or wire.",
          "Upthrust (buoyancy): upward force on object in a fluid due to pressure difference.",
          "Centripetal force: the resultant force towards the center of circular motion."
        ],
        keyPoints: [
          "Normal force is NOT always mg - it depends on the situation",
          "Friction force is self-adjusting up to a maximum value (limiting friction)",
          "Drag increases with speed; terminal velocity when drag = weight"
        ]
      },
      {
        title: "Turning Effects of Forces",
        content: [
          "Moment of a force: M = F × d (perpendicular distance from pivot to line of action of force).",
          "Principle of moments: for an object in equilibrium, the sum of clockwise moments = sum of anticlockwise moments about any point.",
          "A couple is a pair of equal and opposite forces whose lines of action do not coincide.",
          "Torque of a couple: T = F × d (where d is the perpendicular distance between the lines of action).",
          "Centre of gravity: the point through which the entire weight of an object can be considered to act."
        ],
        keyPoints: [
          "Moment = Force × PERPENDICULAR distance (not just distance)",
          "A couple has zero resultant force but a non-zero turning effect",
          "For equilibrium: both resultant force AND resultant moment must be zero"
        ]
      },
      {
        title: "Density & Pressure",
        content: [
          "Density ρ = mass / volume = m/V. Unit: kg/m³.",
          "Pressure P = Force / Area = F/A. Unit: Pa (N/m²) or N/m².",
          "Pressure in a fluid: P = hρg, where h = depth, ρ = fluid density, g = gravitational field strength.",
          "Pressure acts equally in all directions in a fluid.",
          "Upthrust = weight of fluid displaced (Archimedes' principle).",
          "An object floats when its weight equals the upthrust."
        ],
        keyPoints: [
          "Pressure in a fluid depends on DEPTH, not surface area of container",
          "Hydraulic systems: P is same throughout, F₁/A₁ = F₂/A₂",
          "For floating: density of object < density of fluid"
        ]
      }
    ],
    formulas: [
      { name: "Moment", formula: "M = F × d", units: "N·m" },
      { name: "Torque of a Couple", formula: "T = F × d", units: "N·m", notes: "d = distance between forces" },
      { name: "Density", formula: "ρ = m / V", units: "kg/m³" },
      { name: "Pressure", formula: "P = F / A", units: "Pa = N/m²" },
      { name: "Pressure in Fluid", formula: "P = hρg", units: "Pa" },
      { name: "Upthrust", formula: "F = V_submerged × ρ_fluid × g", units: "N" }
    ],
    definitions: [
      { term: "Moment of a Force", definition: "The product of the force and the perpendicular distance from the pivot to the line of action of the force." },
      { term: "Couple", definition: "A pair of equal and opposite coplanar forces whose lines of action do not coincide." },
      { term: "Density", definition: "Mass per unit volume of a substance." },
      { term: "Pressure", definition: "Force per unit area, normal to the surface." },
      { term: "Centre of Gravity", definition: "The single point through which the entire weight of the body may be considered to act." },
      { term: "Equilibrium", definition: "A state in which the resultant force and resultant moment on an object are both zero." }
    ],
    examTips: [
      "For moment questions, always show the pivot point clearly",
      "When resolving forces on a slope, resolve parallel and perpendicular to the slope",
      "For equilibrium, resolve forces in two perpendicular directions AND take moments"
    ]
  },
  {
    id: "work-energy",
    number: 5,
    title: "Work, Energy & Power",
    icon: "Zap",
    color: "orange",
    subtopics: [
      {
        title: "Work & Energy",
        content: [
          "Work done W = F × d × cosθ, where θ is the angle between the force and the direction of motion.",
          "When force is parallel to displacement: W = Fs.",
          "Work done against gravity (lifting): W = mgh.",
          "Work done is a scalar quantity. Unit: Joule (J) = N·m.",
          "Work done = energy transferred.",
          "Work done by a gas: W = PΔV (at constant pressure)."
        ],
        keyPoints: [
          "Work can be negative (when force opposes motion)",
          "Work = area under force-displacement graph",
          "No work is done if force is perpendicular to motion (e.g., circular motion, normal force)"
        ]
      },
      {
        title: "Energy Types & Conservation",
        content: [
          "Kinetic Energy: KE = ½mv²",
          "Gravitational Potential Energy: GPE = mgh",
          "Elastic Potential Energy: EPE = ½kx²",
          "Principle of conservation of energy: energy cannot be created or destroyed, only transferred from one form to another.",
          "Total energy is always conserved in a closed system.",
          "Efficiency = (useful energy output / total energy input) × 100%"
        ],
        keyPoints: [
          "In real systems, some energy is always dissipated (heat, sound)",
          "For falling objects: mgh = ½mv² (if no air resistance)",
          "Efficiency is always less than 100% in real systems"
        ]
      },
      {
        title: "Power",
        content: [
          "Power P = Work done / Time taken = W/t.",
          "Power P = Force × velocity = Fv (when force is in direction of velocity).",
          "Unit: Watt (W) = J/s.",
          "1 horsepower ≈ 746 W."
        ],
        keyPoints: [
          "P = Fv is very useful for vehicle problems",
          "Maximum power = maximum force × maximum speed",
          "When a vehicle reaches maximum speed: driving force = resistive force"
        ]
      },
      {
        title: "Energy & Springs (Hooke's Law)",
        content: [
          "Hooke's Law: F = kx (up to the limit of proportionality).",
          "Elastic Potential Energy stored in a spring: EPE = ½kx² = ½Fx.",
          "The area under a force-extension graph = work done = energy stored.",
          "Spring constant k = F/x. Unit: N/m."
        ],
        keyPoints: [
          "Hooke's law only valid up to limit of proportionality",
          "EPE = area under F-x graph (triangle for linear region)",
          "For two springs in parallel: k_total = k₁ + k₂",
          "For two springs in series: 1/k_total = 1/k₁ + 1/k₂"
        ]
      }
    ],
    formulas: [
      { name: "Work Done", formula: "W = Fs cosθ", units: "J" },
      { name: "Work Done (parallel)", formula: "W = Fs", units: "J" },
      { name: "Kinetic Energy", formula: "KE = ½mv²", units: "J" },
      { name: "Gravitational PE", formula: "GPE = mgh", units: "J" },
      { name: "Elastic PE", formula: "EPE = ½kx²", units: "J" },
      { name: "Power", formula: "P = W/t", units: "W" },
      { name: "Power (Force × Velocity)", formula: "P = Fv", units: "W" },
      { name: "Efficiency", formula: "η = (useful output / total input) × 100%" },
      { name: "Hooke's Law", formula: "F = kx", units: "N" }
    ],
    definitions: [
      { term: "Work Done", definition: "The product of the force and the distance moved in the direction of the force." },
      { term: "Kinetic Energy", definition: "The energy possessed by a moving object due to its motion. KE = ½mv²." },
      { term: "Gravitational Potential Energy", definition: "The energy possessed by an object due to its position in a gravitational field. GPE = mgh." },
      { term: "Power", definition: "The rate of doing work or the rate of energy transfer." },
      { term: "Efficiency", definition: "The ratio of useful energy output to total energy input, expressed as a percentage." },
      { term: "Elastic Potential Energy", definition: "The energy stored in a deformed elastic object (e.g., a stretched spring)." }
    ],
    examTips: [
      "For energy questions, always start with 'Energy conserved: ...'",
      "In slope problems, work done against friction = loss of GPE - gain of KE",
      "For power at constant speed: P = Fv where F = resistive force"
    ]
  },
  {
    id: "deformation",
    number: 6,
    title: "Deformation of Solids",
    icon: "StretchHorizontal",
    color: "teal",
    subtopics: [
      {
        title: "Stress, Strain & Young's Modulus",
        content: [
          "Stress σ = Force / Area = F/A. Unit: Pa (N/m²).",
          "Strain ε = Extension / Original length = ΔL/L. Unit: dimensionless (no units).",
          "Young's Modulus E = Stress / Strain = (F/A) / (ΔL/L) = FL/AΔL. Unit: Pa.",
          "Young's Modulus is a measure of the stiffness of a material.",
          "It is constant for a given material (up to the limit of proportionality)."
        ],
        keyPoints: [
          "Stress is force per unit AREA, not per unit length",
          "Strain has no units (it's a ratio)",
          "Young's modulus is the gradient of the stress-strain graph in the linear region"
        ]
      },
      {
        title: "Force-Extension & Stress-Strain Graphs",
        content: [
          "Limit of proportionality: point up which Hooke's law is obeyed (F ∝ x).",
          "Elastic limit: point up which the material returns to original shape when force is removed. Beyond this, deformation is plastic (permanent).",
          "Yield point: point where material suddenly stretches with no increase in force.",
          "Ultimate tensile stress (UTS): maximum stress a material can withstand before breaking.",
          "Breaking point: where the material fractures.",
          "Area under force-extension graph = work done = energy stored.",
          "Area under stress-strain graph = energy stored per unit volume."
        ],
        keyPoints: [
          "Limit of proportionality and elastic limit are very close but not the same",
          "For a ductile material: elastic deformation → plastic deformation → necking → fracture",
          "For a brittle material: elastic deformation only, then sudden fracture (no plastic region)"
        ]
      },
      {
        title: "Material Properties",
        content: [
          "Ductile: can be drawn into wires (e.g., copper). Shows large plastic deformation.",
          "Brittle: deforms elastically then fractures with little/no plastic deformation (e.g., glass, concrete).",
          "Malleable: can be hammered into thin sheets (e.g., gold, aluminium).",
          "Polymeric (polymers): long-chain molecules, show viscoelastic behavior.",
          "Toughness: the energy absorbed before fracture (area under stress-strain curve).",
          "Stiffness: resistance to deformation (Young's modulus).",
          "Strength: maximum force/stress before breaking."
        ],
        keyPoints: [
          "Know examples of ductile, brittle, malleable, and polymeric materials",
          "Brittle materials have no plastic deformation region",
          "Stiffness ≠ Strength (rubber is not stiff but can be strong)"
        ]
      }
    ],
    formulas: [
      { name: "Stress", formula: "σ = F / A", units: "Pa = N/m²" },
      { name: "Strain", formula: "ε = ΔL / L", notes: "No units" },
      { name: "Young's Modulus", formula: "E = σ / ε = FL / AΔL", units: "Pa" },
      { name: "Energy in Spring", formula: "E = ½Fx = ½kx²", units: "J" },
      { name: "Energy per Unit Volume", formula: "E/V = ½ × stress × strain", units: "J/m³" }
    ],
    definitions: [
      { term: "Stress", definition: "Force per unit cross-sectional area. σ = F/A." },
      { term: "Strain", definition: "The ratio of extension to original length. ε = ΔL/L. It is dimensionless." },
      { term: "Young's Modulus", definition: "The ratio of stress to strain for a material. E = σ/ε. It is a measure of stiffness." },
      { term: "Elastic Deformation", definition: "Deformation in which the material returns to its original shape when the deforming force is removed." },
      { term: "Plastic Deformation", definition: "Deformation in which the material does NOT return to its original shape when the deforming force is removed." },
      { term: "Brittle", definition: "A material that fractures without any noticeable plastic deformation." },
      { term: "Ductile", definition: "A material that can undergo significant plastic deformation before fracturing." },
      { term: "Ultimate Tensile Stress", definition: "The maximum stress that a material can withstand before it breaks." }
    ],
    examTips: [
      "When describing a graph, refer to key points: limit of proportionality, elastic limit, yield point, UTS",
      "For Young's modulus experiment, know how to measure: length (ruler), diameter (micrometer), force (newtonmeter), extension (vernier caliper)",
      "Always explain WHY a material is suitable for an application based on its properties"
    ]
  },
  {
    id: "waves",
    number: 7,
    title: "Waves",
    icon: "Waves",
    color: "cyan",
    subtopics: [
      {
        title: "Wave Basics",
        content: [
          "A progressive (travelling) wave transfers energy without transferring matter.",
          "Wave speed v = frequency f × wavelength λ. v = fλ.",
          "Frequency f = 1/T, where T is the period (time for one complete oscillation).",
          "Amplitude: maximum displacement from equilibrium position.",
          "Wavelength λ: the distance between two consecutive points in phase (e.g., crest to crest).",
          "Phase difference φ: measured in radians or degrees. One complete cycle = 360° = 2π rad."
        ],
        keyPoints: [
          "Wave speed is constant for a given medium",
          "Frequency is determined by the source, wavelength by the medium",
          "Phase difference of π rad (180°) = points are in antiphase"
        ]
      },
      {
        title: "Transverse & Longitudinal Waves",
        content: [
          "Transverse waves: particle oscillations are PERPENDICULAR to the direction of wave propagation (e.g., electromagnetic waves, water waves, waves on a string).",
          "Longitudinal waves: particle oscillations are PARALLEL to the direction of wave propagation (e.g., sound waves).",
          "Longitudinal waves have compressions (high pressure) and rarefactions (low pressure).",
          "Electromagnetic waves are ALL transverse and can travel through a vacuum."
        ],
        keyPoints: [
          "Know examples of each type",
          "EM waves: radio, microwave, IR, visible, UV, X-ray, gamma (in order of increasing frequency)",
          "Sound needs a medium; EM waves don't"
        ]
      },
      {
        title: "The Doppler Effect",
        content: [
          "The Doppler effect is the change in observed frequency (and wavelength) due to relative motion between source and observer.",
          "When source moves towards observer: observed frequency INCREASES, wavelength DECREASES.",
          "When source moves away from observer: observed frequency DECREASES, wavelength INCREASES.",
          "Formula: f_observed = f_source × v / (v ± v_source), where v = wave speed.",
          "For light: redshift (moving away), blueshift (moving towards).",
          "Applications: radar speed guns, medical ultrasound, astronomy (redshift of galaxies)."
        ],
        keyPoints: [
          "The frequency change is due to relative motion, not actual change in wave",
          "For source moving towards: f' = fv/(v - vs)",
          "For source moving away: f' = fv/(v + vs)"
        ]
      },
      {
        title: "Electromagnetic Spectrum",
        content: [
          "All EM waves travel at c = 3.0 × 10⁸ m/s in a vacuum.",
          "Increasing frequency: radio → microwave → infrared → visible → ultraviolet → X-ray → gamma.",
          "Visible light: ~400nm (violet) to ~700nm (red).",
          "EM waves are transverse and consist of oscillating electric and magnetic fields perpendicular to each other and to direction of propagation.",
          "EM waves can be polarized (evidence they are transverse)."
        ],
        keyPoints: [
          "Know approximate wavelengths for each region",
          "Know at least one use and one hazard for each EM wave type",
          "Polarization is proof that EM waves are transverse"
        ]
      },
      {
        title: "Polarization",
        content: [
          "Polarization restricts the oscillations of a transverse wave to one plane.",
          "Unpolarized waves oscillate in all planes perpendicular to direction of propagation.",
          "Light can be polarized using a polarizing filter (e.g., Polaroid).",
          "Malus's Law: I = I₀cos²θ, where θ is the angle between polarizer and analyzer.",
          "Only transverse waves can be polarized (this is evidence that light is a transverse wave).",
          "Reflection and scattering can partially polarize light."
        ],
        keyPoints: [
          "Polarization proves wave is transverse",
          "When polarizer and analyzer are perpendicular: I = 0 (crossed polarizers)",
          "I₀ is the intensity after the first polarizer (half of original)"
        ]
      }
    ],
    formulas: [
      { name: "Wave Speed", formula: "v = fλ", units: "m/s" },
      { name: "Frequency", formula: "f = 1/T", units: "Hz" },
      { name: "Period", formula: "T = 1/f", units: "s" },
      { name: "Phase Difference", formula: "φ = 2πx/λ", units: "rad" },
      { name: "Speed of Light", formula: "c = 3.0 × 10⁸ m/s" },
      { name: "Doppler Effect (source towards)", formula: "f' = fv/(v - vs)" },
      { name: "Doppler Effect (source away)", formula: "f' = fv/(v + vs)" },
      { name: "Malus's Law", formula: "I = I₀cos²θ" }
    ],
    definitions: [
      { term: "Amplitude", definition: "The maximum displacement of a particle from its equilibrium position." },
      { term: "Wavelength", definition: "The distance between two consecutive points on a wave that are in phase." },
      { term: "Frequency", definition: "The number of complete oscillations per unit time." },
      { term: "Period", definition: "The time taken for one complete oscillation." },
      { term: "Wave Speed", definition: "The distance travelled by a wave per unit time. v = fλ." },
      { term: "Transverse Wave", definition: "A wave in which the particle oscillations are perpendicular to the direction of wave propagation." },
      { term: "Longitudinal Wave", definition: "A wave in which the particle oscillations are parallel to the direction of wave propagation." },
      { term: "Doppler Effect", definition: "The change in frequency and wavelength of a wave due to relative motion between the source and the observer." },
      { term: "Polarization", definition: "The restriction of wave oscillations to a single plane perpendicular to the direction of propagation." }
    ],
    examTips: [
      "In wave diagrams, clearly label wavelength, amplitude, and direction of propagation",
      "For Doppler questions, state whether source is moving towards or away",
      "Know uses AND hazards for each EM wave type"
    ]
  },
  {
    id: "superposition",
    number: 8,
    title: "Superposition",
    icon: "Layers",
    color: "fuchsia",
    subtopics: [
      {
        title: "Principle of Superposition",
        content: [
          "When two or more waves meet, the resultant displacement at any point is the vector sum of the individual displacements.",
          "This applies to all types of waves.",
          "Constructive interference: when waves meet in phase (path difference = nλ), amplitudes add.",
          "Destructive interference: when waves meet in antiphase (path difference = (n+½)λ), amplitudes subtract."
        ],
        keyPoints: [
          "Superposition is a principle, not a force",
          "Interference is the RESULT of superposition",
          "Path difference in terms of phase: Δφ = 2π × (path diff) / λ"
        ]
      },
      {
        title: "Stationary (Standing) Waves",
        content: [
          "A stationary wave is formed by the superposition of two progressive waves of the same frequency travelling in opposite directions.",
          "Nodes: points of zero amplitude (always destructive interference).",
          "Antinodes: points of maximum amplitude (always constructive interference).",
          "All particles between nodes are in phase with each other but in antiphase with particles in the next segment.",
          "Adjacent nodes are separated by half a wavelength (λ/2).",
          "The frequency at which a stationary wave forms is called a resonant frequency (or harmonic).",
          "Fundamental frequency (1st harmonic): one loop. f₁ = v/2L (string) or f₁ = v/4L (pipe closed at one end)."
        ],
        keyPoints: [
          "Standing waves do NOT transfer energy",
          "Know how to draw standing wave patterns for 1st, 2nd, 3rd harmonics",
          "Nodes are λ/2 apart; antinodes are halfway between nodes"
        ]
      },
      {
        title: "Diffraction",
        content: [
          "Diffraction is the spreading of waves when they pass through a gap or around an obstacle.",
          "Maximum diffraction occurs when gap size ≈ wavelength.",
          "For significant diffraction: gap size must be comparable to or smaller than the wavelength.",
          "Light diffraction is difficult to observe because λ is very small (~500nm).",
          "Sound diffracts easily (through doorways) because its wavelength is comparable to everyday objects."
        ],
        keyPoints: [
          "More diffraction when gap is smaller relative to wavelength",
          "Diffraction does NOT change frequency or speed",
          "Single slit diffraction: central maximum is twice as wide as secondary maxima"
        ]
      },
      {
        title: "Two-Source Interference",
        content: [
          "Coherent sources: same frequency and constant phase difference.",
          "Path difference for constructive interference: nλ (n = 0, 1, 2...)",
          "Path difference for destructive interference: (n + ½)λ",
          "Young's double slit experiment: uses coherent light to demonstrate interference.",
          "Fringe spacing: w = λD/s, where D = distance to screen, s = slit separation.",
          "Condition for observing interference: sources must be coherent."
        ],
        keyPoints: [
          "Coherent sources are ESSENTIAL for sustained interference pattern",
          "w = λD/s — remember this formula",
          "Fringe spacing increases with larger D, larger λ, smaller s"
        ]
      },
      {
        title: "Diffraction Grating",
        content: [
          "A diffraction grating has many equally spaced slits (typically hundreds per mm).",
          "Condition for maxima: d sinθ = nλ, where d = slit spacing, n = order number.",
          "d = 1/N, where N = number of lines per meter.",
          "More slits = sharper maxima, more intense maxima, more orders visible.",
          "Maximum possible order: n_max = d/λ (when sinθ = 1)."
        ],
        keyPoints: [
          "d sinθ = nλ is the key grating equation",
          "Distinguish between interference maxima and diffraction envelope",
          "To find N (lines per mm), convert to lines per meter: N = 1/d"
        ]
      }
    ],
    formulas: [
      { name: "Path Difference → Phase", formula: "Δφ = 2π × Δx / λ", units: "rad" },
      { name: "Fringe Spacing", formula: "w = λD / s", units: "m" },
      { name: "Diffraction Grating", formula: "d sinθ = nλ", notes: "n = order number" },
      { name: "Slit Spacing", formula: "d = 1 / N", units: "m", notes: "N = lines per meter" },
      { name: "Fundamental (String)", formula: "f₁ = v / 2L", units: "Hz" },
      { name: "Fundamental (Closed Pipe)", formula: "f₁ = v / 4L", units: "Hz" }
    ],
    definitions: [
      { term: "Superposition", definition: "The principle that when two or more waves overlap, the resultant displacement is the vector sum of the individual displacements." },
      { term: "Interference", definition: "The result of superposition where waves combine to produce regions of increased (constructive) or decreased (destructive) amplitude." },
      { term: "Coherent Sources", definition: "Sources that emit waves with a constant phase difference and the same frequency." },
      { term: "Standing Wave", definition: "A wave pattern formed by the superposition of two progressive waves of the same frequency travelling in opposite directions. It stores energy but does not transfer it." },
      { term: "Node", definition: "A point on a standing wave where the amplitude is always zero." },
      { term: "Antinode", definition: "A point on a standing wave where the amplitude is at maximum." },
      { term: "Diffraction", definition: "The spreading of waves as they pass through a gap or around an obstacle." }
    ],
    examTips: [
      "For standing wave questions, clearly identify nodes and antinodes",
      "For Young's double slit, know how to calculate wavelength from measurements",
      "For diffraction grating, remember to convert 'lines per mm' to 'lines per meter'"
    ]
  },
  {
    id: "electricity",
    number: 9,
    title: "Electricity",
    icon: "Plug",
    color: "yellow",
    subtopics: [
      {
        title: "Electric Current & Charge",
        content: [
          "Electric current I is the rate of flow of charge: I = Q/t. Unit: Ampere (A).",
          "Charge Q = It. Unit: Coulomb (C).",
          "The elementary charge e = 1.60 × 10⁻¹⁹ C.",
          "Conventional current flows from positive to negative (direction of positive charge flow).",
          "Electron flow is opposite to conventional current.",
          "For a metal: current is due to the flow of free electrons (delocalised electrons).",
          "In an electrolyte: current is due to the flow of ions (both positive and negative).",
          "Current is the same at all points in a series circuit.",
          "Kirchhoff's First Law: the sum of currents entering a junction = sum of currents leaving it. (This is conservation of charge.)"
        ],
        keyPoints: [
          "Current is NOT used up — it's conserved at junctions",
          "Q = ne for n electrons",
          "1 A = 1 C/s; 1 C = 6.25 × 10¹⁸ electrons"
        ]
      },
      {
        title: "Potential Difference & EMF",
        content: [
          "Potential difference (p.d.) V is the energy transferred per unit charge: V = W/Q. Unit: Volt (V).",
          "1 Volt = 1 Joule per Coulomb.",
          "p.d. across a component = energy transferred from electrical to other forms per unit charge.",
          "Electromotive force (e.m.f.) ε is the energy transferred from other forms to electrical per unit charge when charge passes through the source.",
          "EMF is the terminal p.d. when no current flows (open circuit).",
          "Kirchhoff's Second Law: the sum of EMFs around any closed loop = sum of p.d.s (IR drops) around the loop. (This is conservation of energy.)"
        ],
        keyPoints: [
          "p.d. across a component: energy given BY charges TO the component",
          "EMF: energy given TO charges BY the source",
          "Distinction between EMF and p.d. is crucial for exam"
        ]
      },
      {
        title: "Resistance & Ohm's Law",
        content: [
          "Resistance R = V/I. Unit: Ohm (Ω).",
          "Ohm's Law: the current through a metallic conductor is directly proportional to the p.d. across it, provided temperature remains constant.",
          "Ohmic conductor: obeys Ohm's law (V-I graph is a straight line through origin).",
          "Non-ohmic conductor: does NOT obey Ohm's law (e.g., filament lamp, diode, thermistor).",
          "Resistivity ρ = RA/L. Unit: Ω·m.",
          "Factors affecting resistance: length (R ∝ L), cross-sectional area (R ∝ 1/A), temperature, material."
        ],
        keyPoints: [
          "Ohm's law ONLY applies at constant temperature",
          "Filament lamp: R increases as T increases (V-I curve bends)",
          "NTC thermistor: R decreases as T increases"
        ]
      },
      {
        title: "I-V Characteristics",
        content: [
          "Metallic conductor (at constant temp): straight line through origin. Ohmic.",
          "Filament lamp: curve that flattens at high current (R increases with T).",
          "Semiconductor diode: passes current in one direction only (forward bias). Almost zero current in reverse bias. Threshold voltage ≈ 0.6V for silicon.",
          "NTC thermistor: resistance decreases as temperature increases (more charge carriers released).",
          "LDR (Light Dependent Resistor): resistance decreases as light intensity increases."
        ],
        keyPoints: [
          "Be able to sketch I-V graphs for each component",
          "Know WHY the filament lamp curve bends (temperature increase)",
          "Know applications of thermistors and LDRs"
        ]
      },
      {
        title: "Resistivity",
        content: [
          "Resistivity ρ = RA/L. It is a property of the MATERIAL, not the object.",
          "Unit: Ω·m.",
          "Resistivity depends on temperature.",
          "Experiment: measure V and I for different lengths of wire, calculate R, plot R vs L, gradient = ρ/A.",
          "Need to measure diameter with micrometer to calculate A = π(d/2)²."
        ],
        keyPoints: [
          "Resistivity is an intrinsic property of the material",
          "To determine resistivity: need to measure R, L, A and plot R vs L",
          "Be able to describe the resistivity experiment in detail"
        ]
      }
    ],
    formulas: [
      { name: "Current", formula: "I = Q / t", units: "A" },
      { name: "Charge", formula: "Q = It", units: "C" },
      { name: "p.d.", formula: "V = W / Q", units: "V" },
      { name: "Resistance", formula: "R = V / I", units: "Ω" },
      { name: "Ohm's Law", formula: "V = IR" },
      { name: "Power", formula: "P = IV = I²R = V²/R", units: "W" },
      { name: "Energy", formula: "E = VIt = I²Rt = V²t/R", units: "J" },
      { name: "Resistivity", formula: "ρ = RA / L", units: "Ω·m" },
      { name: "Elementary Charge", formula: "e = 1.60 × 10⁻¹⁹ C" }
    ],
    definitions: [
      { term: "Electric Current", definition: "The rate of flow of electric charge. I = Q/t." },
      { term: "Potential Difference", definition: "The energy transferred per unit charge from electrical energy to other forms when charge passes through a component." },
      { term: "Electromotive Force (EMF)", definition: "The energy transferred per unit charge from other forms to electrical energy when charge passes through a source." },
      { term: "Resistance", definition: "The ratio of potential difference across a conductor to the current through it. R = V/I." },
      { term: "Ohm's Law", definition: "The current through a metallic conductor is directly proportional to the p.d. across it, provided the physical conditions (especially temperature) remain constant." },
      { term: "Resistivity", definition: "A property of a material defined as ρ = RA/L. It is the resistance of a unit length of the material of unit cross-sectional area." }
    ],
    examTips: [
      "Clearly distinguish between EMF and p.d. in your answers",
      "For I-V characteristics, know how to sketch AND explain each graph",
      "Resistivity experiment: know how to minimize errors (keep temperature constant, measure diameter at multiple points)"
    ]
  },
  {
    id: "dc-circuits",
    number: 10,
    title: "D.C. Circuits",
    icon: "CircuitBoard",
    color: "green",
    subtopics: [
      {
        title: "Series & Parallel Circuits",
        content: [
          "Series: same current through all components. Total resistance: R_total = R₁ + R₂ + R₃ + ...",
          "Parallel: same p.d. across all branches. Total resistance: 1/R_total = 1/R₁ + 1/R₂ + 1/R₃ + ...",
          "For two resistors in parallel: R_total = R₁R₂/(R₁+R₂).",
          "In parallel, total resistance is always LESS than the smallest individual resistance.",
          "Ammeter: connected in SERIES (low resistance, ideally zero).",
          "Voltmeter: connected in PARALLEL across component (high resistance, ideally infinite)."
        ],
        keyPoints: [
          "Series: I same, V shared; Parallel: V same, I shared",
          "Know which circuit arrangement to use for each measurement",
          "Ideal ammeter: zero resistance; ideal voltmeter: infinite resistance"
        ]
      },
      {
        title: "Kirchhoff's Laws",
        content: [
          "Kirchhoff's First Law (Current Law): ΣI_in = ΣI_out at any junction. (Conservation of charge.)",
          "Kirchhoff's Second Law (Voltage Law): ΣEMF = ΣIR around any closed loop. (Conservation of energy.)",
          "These laws are used to solve complex circuits with multiple loops and junctions.",
          "Apply K1 at junctions and K2 around loops to set up simultaneous equations."
        ],
        keyPoints: [
          "K1 is conservation of CHARGE, K2 is conservation of ENERGY",
          "For K2, go around the loop in one direction consistently",
          "EMFs are positive when going from - to + terminal"
        ]
      },
      {
        title: "Potential Divider",
        content: [
          "A potential divider consists of two or more resistors in series across a supply.",
          "The output voltage across R₂: V_out = V_in × R₂/(R₁ + R₂).",
          "If one resistor is variable (e.g., potentiometer, LDR, thermistor), V_out can vary.",
          "A potentiometer is a variable resistor used as a potential divider with continuous output.",
          "Applications: sensor circuits (temperature sensor using thermistor, light sensor using LDR)."
        ],
        keyPoints: [
          "V_out = V_in × R₂/(R₁ + R₂) — know this formula!",
          "For a thermistor circuit: as T increases, R_thermistor decreases, V_out decreases",
          "For LDR circuit: as light increases, R_LDR decreases, V_out decreases"
        ]
      },
      {
        title: "Internal Resistance",
        content: [
          "A real power source (cell/battery) has internal resistance r.",
          "EMF equation: ε = V + Ir = I(R + r), where V is terminal p.d., R is external resistance.",
          "Terminal p.d. V = ε - Ir (decreases as current increases).",
          "Lost volts: Ir = ε - V (energy dissipated inside the cell).",
          "Maximum power is delivered to the external load when R = r.",
          "Experiment: plot V vs I graph. Gradient = -r, y-intercept = ε."
        ],
        keyPoints: [
          "ε = IR + Ir = I(R + r)",
          "V-I graph: gradient = -r (negative), intercept = ε",
          "Maximum power transfer when external R = internal r"
        ]
      }
    ],
    formulas: [
      { name: "Series Resistance", formula: "R = R₁ + R₂ + ..." },
      { name: "Parallel Resistance", formula: "1/R = 1/R₁ + 1/R₂ + ..." },
      { name: "Potential Divider", formula: "V_out = V_in × R₂/(R₁ + R₂)" },
      { name: "EMF with Internal Resistance", formula: "ε = V + Ir" },
      { name: "Terminal p.d.", formula: "V = ε - Ir" },
      { name: "Total Circuit", formula: "ε = I(R + r)" },
      { name: "Power Dissipated", formula: "P = I²R" }
    ],
    definitions: [
      { term: "Internal Resistance", definition: "The resistance of the source of EMF within the power source itself, causing energy loss as charge flows through it." },
      { term: "Terminal p.d.", definition: "The potential difference across the terminals of a power source when it is delivering current to an external circuit." },
      { term: "Lost Volts", definition: "The potential difference across the internal resistance of a cell. Lost volts = Ir." },
      { term: "Potential Divider", definition: "A circuit consisting of two or more resistors in series, used to provide a variable or fixed fraction of the input voltage." }
    ],
    examTips: [
      "For internal resistance questions, always write ε = IR + Ir",
      "Remember: terminal p.d. is LESS than EMF when current flows",
      "For potential divider with sensor: explain how V_out changes with the physical quantity"
    ]
  },
  {
    id: "particle-physics",
    number: 11,
    title: "Particle Physics",
    icon: "Atom",
    color: "purple",
    subtopics: [
      {
        title: "Atomic Structure",
        content: [
          "Atom consists of: nucleus (protons + neutrons) and electrons in shells.",
          "Proton: charge = +1.60×10⁻¹⁹ C, mass ≈ 1.67×10⁻²⁷ kg.",
          "Neutron: charge = 0, mass ≈ 1.67×10⁻²⁷ kg (slightly more than proton).",
          "Electron: charge = -1.60×10⁻¹⁹ C, mass ≈ 9.11×10⁻³¹ kg.",
          "Atomic number Z = number of protons.",
          "Mass (nucleon) number A = number of protons + neutrons.",
          "Isotopes: same Z (same element), different A (different number of neutrons).",
          "Specific charge = charge/mass. For a nucleus: specific charge = Ze/(Amₚ)."
        ],
        keyPoints: [
          "Know relative masses and charges of all subatomic particles",
          "Specific charge: q/m — know how to calculate it",
          "Isotopes have the same chemical properties but different physical properties"
        ]
      },
      {
        title: "Fundamental Particles & Forces",
        content: [
          "There are four fundamental forces: gravitational, electromagnetic, strong nuclear, weak nuclear.",
          "Hadrons: particles that feel the strong nuclear force (made of quarks). Include baryons (3 quarks) and mesons (quark-antiquark pair).",
          "Leptons: fundamental particles that do NOT feel the strong force. Include electron, muon, neutrinos and their antiparticles.",
          "Quarks: come in 6 'flavours': up (u), down (d), strange (s), charm (c), top (t), bottom (b).",
          "For AS: focus on u (charge +⅔e) and d (charge -⅓e).",
          "Proton = uud; neutron = udd.",
          "Exchange particles (gauge bosons): photon (EM), W± and Z⁰ (weak), gluon (strong), graviton (gravity - not yet observed)."
        ],
        keyPoints: [
          "Know the quark composition of proton (uud) and neutron (udd)",
          "Leptons: e⁻, μ⁻, νe, νμ (and their antiparticles)",
          "The weak force is responsible for beta decay"
        ]
      },
      {
        title: "Radioactive Decay",
        content: [
          "Alpha decay: emits ⁴₂He (alpha particle). A decreases by 4, Z decreases by 2.",
          "Beta-minus decay: a neutron becomes a proton + electron + antineutrino. d → u + e⁻ + v̄ₑ.",
          "Beta-plus (positron) decay: a proton becomes a neutron + positron + neutrino. u → d + e⁺ + vₑ.",
          "Gamma emission: nucleus releases excess energy as a gamma ray photon. No change in A or Z.",
          "In beta decay, a quark changes flavor (weak force).",
          "Background radiation: from cosmic rays, rocks, medical sources, etc."
        ],
        keyPoints: [
          "Alpha: ⁴₂He, Beta-minus: ⁰₋₁e, Gamma: ⁰₀γ",
          "In beta-minus decay: n → p + e⁻ + v̄ₑ (d → u + e⁻ + v̄ₑ)",
          "Always check A and Z are conserved on both sides"
        ]
      },
      {
        title: "Particle Interactions",
        content: [
          "In any particle reaction: charge, baryon number, lepton number, and energy are conserved.",
          "Baryon number B: baryons have B=1, antibaryons have B=-1, mesons and leptons have B=0.",
          "Lepton number L: leptons have L=+1, antileptons have L=-1, all others have L=0.",
          "Electron lepton number Lₑ and muon lepton number Lμ are conserved SEPARATELY.",
          "Strangeness S: conserved in strong interactions, NOT conserved in weak interactions (e.g., beta decay)."
        ],
        keyPoints: [
          "Conservation laws: charge, baryon number, lepton number, energy",
          "Know which quantities are conserved in strong vs weak interactions",
          "Strangeness is NOT conserved in weak interactions"
        ]
      },
      {
        title: "Energy Levels & Photons",
        content: [
          "Electrons in atoms occupy discrete energy levels (quantised).",
          "Excitation: electron moves to a higher energy level by absorbing a photon with EXACTLY the right energy.",
          "De-excitation: electron moves to a lower energy level, emitting a photon.",
          "Photon energy: E = hf = hc/λ.",
          "Line emission spectrum: discrete wavelengths emitted, unique to each element.",
          "Line absorption spectrum: continuous spectrum with dark lines (absorbed wavelengths).",
          "Ground state: lowest energy level (n=1 for hydrogen).",
          "Ionisation: removing an electron completely from an atom."
        ],
        keyPoints: [
          "E_photon = hf = E_upper - E_lower",
          "Spectral lines are evidence for discrete energy levels",
          "Ionisation energy = energy needed to remove electron from ground state"
        ]
      }
    ],
    formulas: [
      { name: "Photon Energy", formula: "E = hf = hc/λ", units: "J" },
      { name: "Specific Charge", formula: "q/m = Ze/(Amₚ)" },
      { name: "Energy Levels", formula: "ΔE = E_upper - E_lower = hf" },
      { name: "Work Function", formula: "hf = φ + KE_max" },
      { name: "de Broglie Wavelength", formula: "λ = h/p = h/(mv)", units: "m" },
      { name: "Planck's Constant", formula: "h = 6.63 × 10⁻³⁴ J·s" },
      { name: "Electronvolt", formula: "1 eV = 1.60 × 10⁻¹⁹ J" }
    ],
    definitions: [
      { term: "Isotope", definition: "Atoms of the same element with the same number of protons but different numbers of neutrons." },
      { term: "Hadron", definition: "A particle that is affected by the strong nuclear force. Made of quarks." },
      { term: "Lepton", definition: "A fundamental particle that is not affected by the strong nuclear force. Includes electrons and neutrinos." },
      { term: "Quark", definition: "A fundamental particle with a fractional charge (⅔e or -⅓e) that is a constituent of hadrons." },
      { term: "Antiparticle", definition: "A particle with the same mass but opposite charge and quantum numbers as its corresponding particle." },
      { term: "Photon", definition: "A quantum of electromagnetic energy. E = hf. It has zero rest mass." },
      { term: "Excitation", definition: "The process of an electron absorbing energy and moving to a higher energy level within an atom." },
      { term: "Ionisation", definition: "The process of removing an electron from an atom, creating a positive ion." },
      { term: "Work Function", definition: "The minimum energy required to remove an electron from the surface of a metal." },
      { term: "de Broglie Wavelength", definition: "The wavelength associated with a moving particle. λ = h/p." }
    ],
    examTips: [
      "In particle equations, ALWAYS check conservation of charge, baryon number, lepton number",
      "Know the quark composition: proton=uud, neutron=udd",
      "For photon questions: E = hf = hc/λ, use eV when appropriate"
    ]
  },
  {
    id: "nuclear-physics",
    number: 12,
    title: "Nuclear Physics",
    icon: "Radio",
    color: "red",
    subtopics: [
      {
        title: "Nuclear Structure & Stability",
        content: [
          "The nucleus contains protons and neutrons (nucleons), held together by the strong nuclear force.",
          "Strong nuclear force: attractive up to ~3fm, repulsive below ~0.5fm. Very short range.",
          "Stable nuclei tend to have more neutrons than protons for heavier elements.",
          "Nuclear radius: R = R₀A^(1/3), where R₀ ≈ 1.2 × 10⁻¹⁵ m.",
          "Nuclear density is the same for all nuclei (density is independent of A).",
          "Evidence for nuclear structure: Rutherford scattering, alpha particle scattering."
        ],
        keyPoints: [
          "R = R₀A^(1/3) — know this formula",
          "Strong force: short range, attractive up to ~3fm, repulsive below ~0.5fm",
          "Nuclear density is constant (unlike atomic radius which increases with A)"
        ]
      },
      {
        title: "Radioactivity & Half-Life",
        content: [
          "Activity A = rate of decay = ΔN/Δt. Unit: Becquerel (Bq) = decays/s.",
          "Decay constant λ = probability of decay per unit time.",
          "A = λN (activity = decay constant × number of undecayed nuclei).",
          "Half-life t½ = time for half of the radioactive nuclei to decay.",
          "t½ = ln2/λ = 0.693/λ.",
          "Exponential decay: N = N₀e^(-λt), A = A₀e^(-λt).",
          "Carbon-14 dating: used for organic materials up to ~50,000 years old."
        ],
        keyPoints: [
          "A = λN is a key formula",
          "Half-life is INDEPENDENT of the amount of substance",
          "ln(N₀/N) = λt is useful for solving decay problems"
        ]
      },
      {
        title: "Mass Defect & Binding Energy",
        content: [
          "Mass defect Δm = (mass of individual nucleons) - (mass of nucleus).",
          "The 'missing' mass has been converted to binding energy.",
          "E = mc² (Einstein's mass-energy equation).",
          "Binding energy = Δm × c² (energy released when nucleus is formed from nucleons).",
          "Binding energy per nucleon: average energy needed to remove each nucleon.",
          "Iron-56 has the highest binding energy per nucleon (most stable nucleus).",
          "Nuclear fission: heavy nucleus splits → lighter nuclei. Energy released because products have higher binding energy per nucleon.",
          "Nuclear fusion: light nuclei join → heavier nucleus. Energy released because product has higher binding energy per nucleon."
        ],
        keyPoints: [
          "E = mc² converts mass defect to binding energy",
          "Binding energy per nucleon curve: peak at Fe-56",
          "Both fission and fusion move towards Fe-56, releasing energy"
        ]
      },
      {
        title: "Nuclear Fission & Fusion",
        content: [
          "Fission: a heavy nucleus (e.g., U-235) absorbs a neutron and splits into two lighter nuclei, releasing neutrons and energy.",
          "Chain reaction: neutrons from fission cause further fission reactions.",
          "Critical mass: minimum mass of fissionable material needed to sustain a chain reaction.",
          "Controlled fission: nuclear power stations use control rods (boron) to absorb neutrons.",
          "Fusion: two light nuclei (e.g., deuterium and tritium) combine to form a heavier nucleus, releasing energy.",
          "Fusion requires extremely high temperatures (>10⁷ K) to overcome electrostatic repulsion.",
          "Fusion is the process in stars and is cleaner than fission (less radioactive waste)."
        ],
        keyPoints: [
          "Fission: heavy → lighter + neutrons + energy",
          "Fusion: light → heavier + energy",
          "Both processes increase binding energy per nucleon"
        ]
      }
    ],
    formulas: [
      { name: "Nuclear Radius", formula: "R = R₀A^(1/3)", notes: "R₀ ≈ 1.2 × 10⁻¹⁵ m" },
      { name: "Activity", formula: "A = λN", units: "Bq" },
      { name: "Half-life", formula: "t½ = ln2 / λ", units: "s" },
      { name: "Decay Equation", formula: "N = N₀e^(-λt)" },
      { name: "Activity Decay", formula: "A = A₀e^(-λt)" },
      { name: "Mass-Energy", formula: "E = mc²", units: "J" },
      { name: "Binding Energy", formula: "BE = Δm × c²", units: "J" },
      { name: "1 u (atomic mass unit)", formula: "1 u = 1.661 × 10⁻²⁷ kg = 931.5 MeV" }
    ],
    definitions: [
      { term: "Half-life", definition: "The time taken for half of the radioactive nuclei in a sample to decay." },
      { term: "Activity", definition: "The rate at which nuclei decay in a radioactive sample. A = λN. Unit: Becquerel (Bq)." },
      { term: "Decay Constant", definition: "The probability of decay per unit time for each nucleus." },
      { term: "Mass Defect", definition: "The difference between the mass of the separated nucleons and the mass of the nucleus." },
      { term: "Binding Energy", definition: "The minimum energy required to completely separate a nucleus into its individual nucleons." },
      { term: "Nuclear Fission", definition: "The splitting of a heavy nucleus into two lighter nuclei, accompanied by the release of energy and neutrons." },
      { term: "Nuclear Fusion", definition: "The joining of two light nuclei to form a heavier nucleus, accompanied by the release of energy." }
    ],
    examTips: [
      "For decay problems, show the logarithmic working: ln(N₀/N) = λt",
      "Binding energy per nucleon graph: know how to identify fission and fusion regions",
      "In fission, count neutrons to determine if chain reaction is possible"
    ]
  }
];

export const examTips: ExamTip[] = [
  {
    category: "Command Words in Exams",
    tips: [
      "Define: Give the precise meaning (as in the syllabus definition)",
      "Describe: Give an account of what happens (no explanation needed)",
      "Explain: Give a reason for what happens (use physics reasoning)",
      "Deduce: Derive from given information",
      "Determine: Calculate or find from a graph",
      "Justify: Give evidence/reasoning to support an answer",
      "Predict: Suggest what will happen based on physics",
      "Suggest: Propose an answer using knowledge and reasoning",
      "State: Express without justification (brief answer)",
      "Sketch: Draw approximately (label key features)",
      "Compare: Give similarities AND differences"
    ]
  },
  {
    category: "Show Your Working",
    tips: [
      "ALWAYS show your working - method marks are available even if the final answer is wrong",
      "Write the formula first, then substitute values with units, then calculate",
      "For multi-step problems, show each intermediate result",
      "Include units in every step, not just the final answer",
      "Use significant figures correctly (usually 3 SF, or match the data given)"
    ]
  },
  {
    category: "Graph Skills",
    tips: [
      "Always label axes with quantity AND unit",
      "Choose appropriate scale (fills at least half the graph paper)",
      "Plot points accurately (sharp pencil, crosses)",
      "Line of best fit: straight line or smooth curve through points",
      "For gradient: draw a LARGE triangle, show the calculation",
      "For y-intercept: read off the graph or extend the line",
      "Always include units for gradient and intercept"
    ]
  },
  {
    category: "Practical Skills",
    tips: [
      "Know how to use: vernier caliper, micrometer screw gauge, stopwatch, ammeter, voltmeter",
      "Repeat readings and calculate mean to improve precision",
      "Identify and comment on the largest source of uncertainty",
      "Suggest specific improvements (not just 'be more careful')",
      "Control variables: state which variables must be kept constant and why",
      "For timing: use large distances to reduce % uncertainty in time"
    ]
  },
  {
    category: "3-Day Revision Strategy",
    tips: [
      "Day 1: Review ALL formulas and definitions (make flashcards, test yourself)",
      "Day 1: Do past paper questions on Topics 1-6 (focus on method, not just answers)",
      "Day 2: Review remaining topics (7-12) and do past paper questions",
      "Day 2: Practice drawing graphs and interpreting data",
      "Day 3: Do at least 2 full past papers under timed conditions",
      "Day 3: Review mark schemes for questions you got wrong",
      "Sleep well the night before - your brain consolidates memory during sleep",
      "In the exam: read questions carefully, manage your time (1 mark ≈ 1.5 min)",
      "Never leave a question blank - attempt everything for method marks"
    ]
  },
  {
    category: "Common Mistakes to Avoid",
    tips: [
      "Confusing mass and weight (mass is in kg, weight in N)",
      "Forgetting to convert units (cm to m, g to kg, kN to N)",
      "Writing 'gravity' instead of 'gravitational field strength' (g = 9.81 N/kg)",
      "Confusing EMF and p.d.",
      "Forgetting that area under v-t graph is displacement (not distance)",
      "Not defining positive direction in momentum/vector problems",
      "Confusing systematic and random errors",
      "Not quoting answer to appropriate significant figures",
      "Using v = fλ but forgetting v is the speed in that medium, not always c"
    ]
  }
];

export const importantConstants = [
  { name: "Speed of Light", symbol: "c", value: "3.00 × 10⁸ m/s" },
  { name: "Planck's Constant", symbol: "h", value: "6.63 × 10⁻³⁴ J·s" },
  { name: "Elementary Charge", symbol: "e", value: "1.60 × 10⁻¹⁹ C" },
  { name: "Electron Mass", symbol: "mₑ", value: "9.11 × 10⁻³¹ kg" },
  { name: "Proton/Neutron Mass", symbol: "mₚ", value: "1.67 × 10⁻²⁷ kg" },
  { name: "Gravitational Field Strength", symbol: "g", value: "9.81 N/kg (or m/s²)" },
  { name: "Atomic Mass Unit", symbol: "u", value: "1.661 × 10⁻²⁷ kg" },
  { name: "Avogadro's Number", symbol: "N_A", value: "6.02 × 10²³ mol⁻¹" },
  { name: "Boltzmann Constant", symbol: "k_B", value: "1.38 × 10⁻²³ J/K" },
  { name: "Permittivity of Free Space", symbol: "ε₀", value: "8.85 × 10⁻¹² F/m" },
  { name: "Permeability of Free Space", symbol: "μ₀", value: "4π × 10⁻⁷ T·m/A" },
  { name: "1 eV", symbol: "eV", value: "1.60 × 10⁻¹⁹ J" }
];

export const siPrefixes = [
  { prefix: "tera", symbol: "T", power: "10¹²" },
  { prefix: "giga", symbol: "G", power: "10⁹" },
  { prefix: "mega", symbol: "M", power: "10⁶" },
  { prefix: "kilo", symbol: "k", power: "10³" },
  { prefix: "centi", symbol: "c", power: "10⁻²" },
  { prefix: "milli", symbol: "m", power: "10⁻³" },
  { prefix: "micro", symbol: "μ", power: "10⁻⁶" },
  { prefix: "nano", symbol: "n", power: "10⁻⁹" },
  { prefix: "pico", symbol: "p", power: "10⁻¹²" },
  { prefix: "femto", symbol: "f", power: "10⁻¹⁵" }
];

export const emSpectrum = [
  { type: "Radio", wavelength: "> 10⁻¹ m", frequency: "< 3 × 10⁹ Hz", use: "Communication, broadcasting", hazard: "Heating of tissues (minimal)" },
  { type: "Microwave", wavelength: "10⁻³ - 10⁻¹ m", frequency: "3 × 10⁹ - 3 × 10¹¹ Hz", use: "Cooking, satellite communication, radar", hazard: "Internal heating of body tissues" },
  { type: "Infrared", wavelength: "7 × 10⁻⁷ - 10⁻³ m", frequency: "3 × 10¹¹ - 4 × 10¹⁴ Hz", use: "Remote controls, thermal imaging, optical fibers", hazard: "Skin burns" },
  { type: "Visible", wavelength: "4 × 10⁻⁷ - 7 × 10⁻⁷ m", frequency: "4 × 10¹⁴ - 7.5 × 10¹⁴ Hz", use: "Human vision, optical instruments", hazard: "Very bright light damages retina" },
  { type: "Ultraviolet", wavelength: "10⁻⁸ - 4 × 10⁻⁷ m", frequency: "7.5 × 10¹⁴ - 3 × 10¹⁶ Hz", use: "Sterilisation, fluorescence, tanning beds", hazard: "Skin cancer, eye damage" },
  { type: "X-ray", wavelength: "10⁻¹¹ - 10⁻⁸ m", frequency: "3 × 10¹⁶ - 3 × 10¹⁹ Hz", use: "Medical imaging, security scanning", hazard: "Cell damage, cancer risk" },
  { type: "Gamma", wavelength: "< 10⁻¹¹ m", frequency: "> 3 × 10¹⁹ Hz", use: "Cancer treatment, sterilisation, PET scans", hazard: "Severe cell damage, radiation sickness" }
];
