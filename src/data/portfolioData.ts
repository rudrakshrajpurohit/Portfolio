export interface ExperienceItem {
  role: string;
  organization: string;
  period: string;
  location: string;
  summary: string;
}

export interface ProjectItem {
  index: string;
  title: string;
  category: string;
  summary: string;
  highlights: string[];
  stack: string[];
}

export interface ResearchPaper {
  title: string;
  venue: string;
  year?: string;
  status: 'Published' | 'Under Review';
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface AchievementItem {
  title: string;
  context: string;
}

export const PROFILE = {
  firstName: 'Rudraksh',
  lastName: 'Rajpurohit',
  fullName: 'Rudraksh Rajpurohit',
  tagline: 'AI & ML Researcher · Digital Twin Engineer · Builder',
  location: 'Chennai, India',
  email: '5716.rudrakshrajpurohit@gmail.com',
  githubUrl: 'https://github.com/rudrakshrajpurohit',
  githubHandle: 'github.com/rudrakshrajpurohit',
  linkedinUrl: 'https://linkedin.com/in/rudrakshrajpurohit',
  linkedinHandle: 'linkedin.com/in/rudrakshrajpurohit',
  scholarUrl: 'https://scholar.google.com/citations?user=RKz93HwAAAAJ&hl=en',
  heroSubtext:
    'Computer Science (AI & ML) undergraduate at SRM IST and Co-founder of Foresight X Lab. Building AI/ML systems, LLM workflows, and physics-informed Digital Twins for resilient infrastructure and disaster management.',
} as const;

export const EDUCATION = {
  degree: 'B.Tech in Computer Science and Engineering (AI & ML)',
  institution: 'SRM Institute of Science and Technology',
  campus: 'Kattankulathur, Chennai',
  period: '2024 – 2028',
  cgpa: '8.92',
} as const;

export const PROJECTS: ProjectItem[] = [
  {
    index: '01',
    title: 'Machine Condition Monitoring System',
    category: 'Predictive Maintenance · IoT + ML',
    summary:
      'Real-time vibration analysis and anomaly detection pipeline built to identify equipment faults before failure and reduce maintenance overhead.',
    highlights: [
      'Engineered sensor acquisition using Arduino Mega and ADXL335 accelerometers for continuous vibration telemetry.',
      'Trained machine learning models to classify anomalies and forecast mechanical equipment failures.',
      'Integrated a live monitoring workflow focused on system reliability and proactive diagnostics.',
    ],
    stack: ['Python', 'Arduino Mega', 'ADXL335', 'Machine Learning', 'Signal Analysis'],
  },
  {
    index: '02',
    title: 'LegalEase AI',
    category: 'LegalTech · Full-Stack LLM Platform',
    summary:
      'AI-driven platform that transforms dense legal documents into structured, understandable insights with clause detection, risk analysis, and multilingual explanations.',
    highlights: [
      'Built a responsive document interaction and visualization interface using React, Tailwind CSS, and shadcn/ui.',
      'Integrated FastAPI, LangChain, and Vertex AI to orchestrate clause extraction, risk scoring, and automated summaries.',
      'Designed multilingual explanation flows to make complex contracts accessible across languages.',
    ],
    stack: ['React', 'Tailwind CSS', 'shadcn/ui', 'FastAPI', 'LangChain', 'Vertex AI'],
  },
];

export const PUBLISHED_PAPERS: ResearchPaper[] = [
  {
    title:
      'Experimental Investigation for Stabilization of Subgrade Using Demolition Waste with Different Fibres',
    venue: 'IYGEC 2025 · Lecture Notes in Civil Engineering, vol 835, Springer, Singapore',
    year: '2026',
    status: 'Published',
  },
  {
    title:
      'Enhancing Flood Prediction in Kerala with Digital Twin Technology and Real-Time Simulation',
    venue: 'Ground Improvement, Landfills and Sustainability, Volume I',
    year: '2026',
    status: 'Published',
  },
];

export const UNDER_REVIEW_PAPERS: ResearchPaper[] = [
  {
    title:
      'State of the Art Review on Challenges and Opportunities of Machine Learning Applications in Geotechnical Earthquake Engineering',
    venue: 'IYGEC 2025 · Lecture Notes in Civil Engineering, vol 835, Springer, Singapore',
    year: '2026',
    status: 'Under Review',
  },
  {
    title:
      'AI-Driven Digital Twin Framework for Real-Time Earthquake Response and Intelligent Disaster Management',
    venue: 'Indian Geotechnical Conference (IGC 2026)',
    year: '2026',
    status: 'Under Review',
  },
  {
    title:
      'A Physics-Informed Neural Network Framework for Early Detection and Localization of Toxic Seepage in Tailings Dams',
    venue: 'International Conference on Tenets for Geosystem Surety',
    status: 'Under Review',
  },
  {
    title:
      'A Physics-Based Digital Twin Framework for Beam Deformation Visualization Using OpenSees and Unreal Engine',
    venue: '18th Symposium on Earthquake Engineering',
    status: 'Under Review',
  },
  {
    title: 'Residual-Driven Sensor Placement for Seismic Buildings Using Physics-Informed Digital Twins',
    venue: 'Peer Review Submission',
    status: 'Under Review',
  },
  {
    title: 'Dynamic Earthquake Evacuation Planning using Digital Twins and Physics-Informed Neural Networks',
    venue: 'Peer Review Submission',
    status: 'Under Review',
  },
  {
    title: 'Real-Time Structural Health Monitoring of Bridges Using AI and Digital Twin Technology',
    venue: 'Peer Review Submission',
    status: 'Under Review',
  },
  {
    title:
      'Hybrid Deep Learning–ANFIS Model with SHAP Explainability for Probabilistic Liquefaction Failure Assessment',
    venue: 'GeoSphere 2027: From Ground Reality to Intelligent Systems',
    status: 'Under Review',
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    role: 'Research Collaborator',
    organization: 'IIT Roorkee & Ministry of Housing and Urban Affairs',
    period: '2026 – Present',
    location: 'Remote / India',
    summary:
      'Developing a Digital Twin framework for real-time structural health assessment, integrating physics-based modelling, sensor data, damage detection, and 3D simulation for resilient infrastructure.',
  },
  {
    role: 'Research Collaborator',
    organization: 'National Chung Cheng University',
    period: '2025 – Present',
    location: 'Taiwan (Remote)',
    summary:
      'Developing an AI-enabled Digital Twin for flood monitoring and simulation, combining hydrological data, machine learning, live telemetry, and 3D visualization for disaster management.',
  },
  {
    role: 'Co-founder (Student Research Initiative)',
    organization: 'Foresight X Lab',
    period: '2025 – Present',
    location: 'Chennai, India',
    summary:
      'Co-founded and lead within a 7-member student research team building AI/ML and Digital Twin solutions for earthquake response and real-world disaster management.',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: 'Languages',
    items: ['Python', 'C++', 'Java', 'JavaScript'],
  },
  {
    category: 'Web Technologies',
    items: ['React', 'Tailwind CSS', 'HTML', 'WordPress'],
  },
  {
    category: 'Research & Simulation',
    items: ['Unreal Engine', 'OpenSees', 'Blender'],
  },
  {
    category: 'Tools',
    items: ['Git', 'GitHub', 'VS Code'],
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    title: 'Research Presentation',
    context: '10th International Young Geotechnical Engineers Conference (IYGEC), IIT Indore',
  },
  {
    title: 'Research Presentation',
    context: 'International Conference on Ground Improvement, Landfills & Sustainability (GLS-2025), IISc Bangalore',
  },
  {
    title: '2nd Place',
    context: 'APPXCELERATE 1.0 Hackathon',
  },
  {
    title: 'Semi-Finalist',
    context: 'Economic Times AI Hackathon 2026',
  },
];

export const CERTIFICATIONS: string[] = [
  'Next-Generation Digital Twin Technology — Overview and Hands-On',
  'ChatGPT Prompt Engineering for Developers',
];
