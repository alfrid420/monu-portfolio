export interface ProjectItem {
  id: string;
  title: string;
  description: string;
  tech: string[];
  href: string;
  linkLabel: string;
  isExternal: boolean;
}

export interface EducationItem {
  title: string;
  institution: string;
  periodOrDetail: string;
}

export interface CertificationItem {
  title: string;
  detail?: string;
}

export const HERO_CONTENT = {
  headline: 'I BUILD AI THAT ACTUALLY WORKS.',
  subheadline: "Hi, I'm Monu — AI/ML Engineer from Hyderabad.",
} as const;

export const ABOUT_CONTENT = {
  lead: "I'm Monu Mishra, a fresher AI/ML engineer from Hyderabad.",
  details: [
    'Currently completing a BCA at Pragnya Degree College, Osmania University (2023–2026), alongside hands-on training in machine learning, deep learning, and local LLM workflows.',
    'Worked as an AI Engineer Intern at Rubixe.com (May–Sep 2026), where I delivered proof-of-concept ML systems for healthcare imaging and credit risk.',
  ],
} as const;

export const PROJECTS: ProjectItem[] = [
  {
    id: 'diabetic-retinopathy',
    title: 'Diabetic Retinopathy Detection',
    description:
      'MobileNetV2 model across 1,764 images and 3 classes achieving 85% accuracy and 0.82 macro F1, with Grad-CAM explainability and a Gradio interface.',
    tech: ['MobileNetV2', 'Grad-CAM', 'Gradio'],
    href: 'https://github.com/alfrid420/diabetic-retinopathy-detection',
    linkLabel: 'View on GitHub',
    isExternal: true,
  },
  {
    id: 'credit-risk-scorecard',
    title: 'Credit Risk Scorecard',
    description:
      'Logistic regression scorecard using WOE/IV binning and MySQL across 186,000 accounts.',
    tech: ['Logistic Regression', 'WOE/IV', 'MySQL'],
    href: '#contact',
    linkLabel: 'Client PoC · Ask for Details',
    isExternal: false,
  },
  {
    id: 'rag-pdf-analyser',
    title: 'RAG-based PDF Document Analyser',
    description:
      'Fully local PDF document question-answering pipeline built with LangChain, ChromaDB, and Llama 3 with no cloud dependency.',
    tech: ['LangChain', 'ChromaDB', 'Llama 3'],
    href: 'https://github.com/alfrid420/RAG-Based-Document-Analyser',
    linkLabel: 'View on GitHub',
    isExternal: true,
  },
  {
    id: 'olist-forecasting',
    title: 'Olist E-commerce Analytics & Forecasting',
    description:
      'Time-series forecasting and interactive analytics dashboard across 100,000 orders built with Prophet and Streamlit.',
    tech: ['Prophet', 'Streamlit'],
    href: '#contact',
    linkLabel: 'Ask for Details',
    isExternal: false,
  },
];

export const SKILLS: string[] = [
  'Python',
  'SQL',
  'scikit-learn',
  'TensorFlow/Keras',
  'LLMs',
  'RAG',
  'LangChain',
  'ChromaDB',
  'Streamlit',
  'Git',
  'n8n (basic)',
];

export const EXPERIENCE = {
  role: 'AI Engineer Intern',
  company: 'Rubixe.com',
  period: 'May–Sep 2026',
  summary:
    'Built the Diabetic Retinopathy Detection and Credit Risk Scorecard systems as client proof-of-concepts.',
} as const;

export const CERTIFICATIONS: CertificationItem[] = [
  {
    title: 'NASSCOM FutureSkills Prime AI Engineer',
    detail: 'Gold, 88/100',
  },
  {
    title: 'IABAC Certified AI Expert',
  },
  {
    title: 'IABAC Data Science Foundation',
  },
];

export const EDUCATION: EducationItem[] = [
  {
    title: 'Bachelor of Computer Applications (BCA)',
    institution: 'Pragnya Degree College, Osmania University',
    periodOrDetail: '2023–2026',
  },
  {
    title: 'DataMites AI Engineer Program',
    institution: 'DataMites',
    periodOrDetail: '400+ hours',
  },
];

export const CONTACT = {
  email: 'monumonukumar150@gmail.com',
  linkedin: 'https://www.linkedin.com/in/monu-mishra-b55998357',
  github: 'https://github.com/alfrid420',
} as const;
