import { CropSpecimen } from "./types";

export const CROP_SPECIMENS: CropSpecimen[] = [
  {
    id: "spec-tomato-blight",
    name: "Tomato Leaf - Spotted target spots",
    cropType: "Tomato",
    conditionName: "EarlyBlight",
    icon: "🍅",
    color: "from-red-500/10 to-orange-500/10 border-red-500/20 text-red-400",
    sampleImgDescription: "Necrotic concentric lesions surrounded by a yellow chlorotic halo. Early stage of fungal sporulation."
  },
  {
    id: "spec-potato-blight",
    name: "Potato Leaf - Water-soaked rot spots",
    cropType: "Potato",
    conditionName: "LateBlight",
    icon: "🥔",
    color: "from-amber-600/10 to-yellow-600/10 border-amber-500/20 text-amber-300",
    sampleImgDescription: "Water-soaked dark lesions spreading rapidly with faint downy mildew borders in cool humidity conditions."
  },
  {
    id: "spec-rice-blast",
    name: "Rice Panicle - Spindle lesions with gray core",
    cropType: "Rice",
    conditionName: "Blast",
    icon: "🌾",
    color: "from-emerald-500/10 to-teal-500/10 border-emerald-500/20 text-emerald-400",
    sampleImgDescription: "Spindle-shaped diamond lesions on the blade causing severe structural drying and neck-rot susceptibility."
  },
  {
    id: "spec-wheat-rust",
    name: "Wheat Leaf - Dust-orange pustules",
    cropType: "Wheat",
    conditionName: "LeafRust",
    icon: "🌾",
    color: "from-orange-500/10 to-amber-700/10 border-orange-500/20 text-orange-400",
    sampleImgDescription: "Linear rows of rust-colored uredinia pustules scattering dusty orange fungal spores upon physical contact."
  },
  {
    id: "spec-tomato-healthy",
    name: "Healthy Vine Leaf - Normal Chlorophyll",
    cropType: "Tomato",
    conditionName: "Healthy",
    icon: "🌿",
    color: "from-emerald-600/10 to-green-500/10 border-emerald-500/20 text-green-400",
    sampleImgDescription: "Perfect green leaf with uniform cell wall rigidity, healthy chloroplast dispersion, and zero pathogens."
  }
];

export const MOCK_MARKET_TRENDS = [
  { month: "Jan", tomatoPrice: 18, potatoPrice: 22, ricePrice: 38, wheatPrice: 26 },
  { month: "Feb", tomatoPrice: 24, potatoPrice: 23, ricePrice: 39, wheatPrice: 26 },
  { month: "Mar", tomatoPrice: 32, potatoPrice: 24, ricePrice: 37, wheatPrice: 28 },
  { month: "Apr", tomatoPrice: 42, potatoPrice: 26, ricePrice: 38, wheatPrice: 27 },
  { month: "May", tomatoPrice: 48, potatoPrice: 27, ricePrice: 41, wheatPrice: 29 },
  { month: "Jun", tomatoPrice: 30, potatoPrice: 29, ricePrice: 42, wheatPrice: 30 },
  { month: "Jul", tomatoPrice: 26, potatoPrice: 31, ricePrice: 43, wheatPrice: 31 },
  { month: "Aug", tomatoPrice: 22, potatoPrice: 30, ricePrice: 45, wheatPrice: 30 },
  { month: "Sep", tomatoPrice: 35, potatoPrice: 28, ricePrice: 44, wheatPrice: 33 },
  { month: "Oct", tomatoPrice: 41, potatoPrice: 26, ricePrice: 42, wheatPrice: 32 },
  { month: "Nov", tomatoPrice: 50, potatoPrice: 24, ricePrice: 43, wheatPrice: 31 },
  { month: "Dec", tomatoPrice: 32, potatoPrice: 25, ricePrice: 46, wheatPrice: 34 }
];

export const TAMIL_NADU_BRANCHES = [
  "Artificial Intelligence & Data Science",
  "Computer Science & Engineering",
  "Information Technology",
  "Artificial Intelligence & Machine Learning",
  "Electronics & Communication Engineering",
  "Data Science & Analytics"
];

export const SANJAY_SKILLS = [
  {
    category: "Core Intelligence",
    items: [
      { name: "Artificial Intelligence", level: 93, desc: "Machine Learning models development, agent design paradigms, predictive modeling." },
      { name: "Computer Vision", level: 88, desc: "Saliency mapping, crop pathogen recognition, neural image classifications." },
      { name: "Agent Engineering", level: 90, desc: "Chat systems, prompt template routing, decision automation models with Watson/Gemini." }
    ]
  },
  {
    category: "Languages & Frameworks",
    items: [
      { name: "Python Programming", level: 95, desc: "Pandas/NumPy pipelines, PyTorch neural networks, automated scripting packages." },
      { name: "Java Programming", level: 86, desc: "Object-oriented program safety core, backend structures, data structures." },
      { name: "SQL Programming", level: 90, desc: "Relational database structures, relational integrity keys, complex window aggregates." }
    ]
  },
  {
    category: "Web & Deployment Solutions",
    items: [
      { name: "Web Developing", level: 88, desc: "Modern full-stack web products, robust state machines, Tailwind, full Express frameworks." },
      { name: "AI/ML Ops", level: 82, desc: "Fast API structures, edge integration model constraints, client-server proxy pipelines." }
    ]
  }
];
