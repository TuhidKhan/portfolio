export const profile = {
  name: "Tuhid Khan",
  title: "Full Stack AI Engineer",
  domain: "https://tuhidkhan.42web.io",
  portrait: "assets/tuhid.jpg",
  available: false,
  demoMode: false,
  cv: "",
  email: "",
  whatsapp: "",
  kaggle: "",
  github: "https://github.com/TuhidKhan",
  linkedin: "https://www.linkedin.com/in/tuhid-khan/",
  intro:
    "working across data analytics, machine learning, computer vision and generative AI. I build practical applications and automate everyday workflows.",
  bio: "I like building software around a specific problem. How can a shop owner turn a single photo into a video? How can someone check the source of an AI answer? At DevSil, I work through questions like these from the first data sample to the interface people use.",
  history: {
    Experience: [],
    Education: [],
    Mentorship: [
      {
        organization: "DevSil",
        role: "AI and Data Science Mentorship Program",
        description:
          "I’ve completed Generative AI. My next phase is AI Agents.",
      },
    ],
    Certifications: [],
  },
};
export const phases = [
  [
    "Data Analytics",
    "Clean data, explore patterns and communicate findings visually.",
    "chart-column",
    "",
    "SQL · Pandas",
  ],
  [
    "Machine Learning",
    "Compare predictive models and test them on unseen data.",
    "network",
    "",
    "Scikit-learn · XGBoost",
  ],
  [
    "Computer Vision",
    "Detect objects, read text and classify images.",
    "scan-line",
    "",
    "OpenCV · YOLO",
  ],
  [
    "Generative AI",
    "Ground answers in documents and generate useful content.",
    "sparkles",
    "Completed",
    "Gemini · RAG",
  ],
  [
    "AI Agents",
    "Coordinate tools and delegate tasks between agents.",
    "workflow",
    "Next",
    "Tool calling · Orchestration",
  ],
  [
    "AI Automation",
    "Connect applications with approval steps and automated workflows.",
    "zap",
    "",
    "APIs · Webhooks",
  ],
];
export const services = [
  [
    "Data Analytics",
    "Turn messy records into clear charts and reports.",
    false,
  ],
  [
    "Machine Learning",
    "Build predictive models and test their performance on new data.",
    false,
  ],
  [
    "Computer Vision",
    "Read handwritten notes, recognize banknotes and locate objects in photos.",
    true,
  ],
  [
    "Generative AI",
    "Build document search tools and turn product photos into narrated videos.",
    true,
  ],
  ["AI Agents", "Coordinate tasks across tools with human oversight.", false],
  ["AI Automation", "Connect apps to automate repeated tasks.", false],
  [
    "Full Stack AI Development",
    "Connect a web interface to an AI model through a backend API.",
    true,
    "FastAPI",
  ],
  [
    "Deployment and Integration",
    "Connect model services to hosted web apps.",
    true,
    "Netlify",
  ],
];
export const groups = {
  "AI & Data": "Python,OpenCV,YOLO,EasyOCR,ResNet-50,OCR",
  "Generative AI & Agents": "Gemini,Groq,RAG,ChromaDB,BM25",
  Development: "Next.js,FastAPI,Streamlit,Node.js,Tailwind CSS",
  "Automation & Integrations": "FFmpeg,FastAPI",
  "Deployment & Tools": "Netlify,Hugging Face,GitHub",
};
/** @type {Array<[string,string,number,string,string,string,string,string]>} */
const records = [
  [
    "ai-ad-maker",
    "AI Ad Maker",
    4,
    "I turn one product photo and a short description into a narrated 720p video for small shops.",
    "Python,Node.js,FFmpeg",
    "Small shops may have a product photo but no video editing setup.",
    "Product photo|Narration|MP4 rendering",
    "FFmpeg combines the visual and audio tracks into a downloadable video.",
    "The demo processes one job at a time. Access and provider spending need limits before public use.",
  ],
  [
    "parking_lot-space-detection",
    "Smart Parking",
    3,
    "I use computer vision to identify open, occupied and partially occupied parking bays.",
    "Python,YOLO,Streamlit",
    "A partially blocked space can look empty in a simple vehicle count.",
    "Parking image|YOLOv8|Occupancy map",
    "A fine-tuned detector locates parking bays. The dashboard distinguishes three occupancy states so a person can review each space.",
    "The result describes the supplied image. It cannot guarantee a space is still open.",
  ],
  [
    "pakistan-law-helper",
    "Pakistan Law Helper",
    4,
    "I built a search tool that answers questions about Pakistani law and checks the sections it cites.",
    "Python,Streamlit,ChromaDB,Gemini,Groq,RAG,BM25",
    "A fluent answer is hard to trust if the reader cannot locate its source.",
    "Legal question|Hybrid search|Citation check",
    "ChromaDB finds related passages and BM25 matches exact terms. Gemini or Groq generates the answer. A separate check validates section references.",
    "Section checks cannot guarantee the interpretation is correct. This tool is for information only.",
  ],
  [
    "careerbridge-ai-resume-maker",
    "CareerBridge",
    4,
    "I built a tool that drafts a résumé and cover letter from a job listing and the applicant’s background.",
    "Python,FastAPI,Next.js,Tailwind CSS,Gemini,Groq",
    "Applicants need to highlight relevant experience for each opening.",
    "Job and profile|FastAPI|Draft documents",
    "A Next.js interface sends the job and candidate details to a Python backend. If Gemini is unavailable, the backend can try Groq.",
    "Applicants should check every detail before sending a draft.",
  ],
  [
    "handwritten-notes-to-digital-text",
    "Handwriting to Text",
    3,
    "I convert photos of handwritten notes into searchable, editable text.",
    "Python,OpenCV,EasyOCR,OCR",
    "Handwritten notes are difficult to search or reuse in a document.",
    "Note photo|OpenCV|Editable text",
    "OpenCV prepares the image before EasyOCR recognizes the writing. The result can be edited instead of retyping the whole page.",
    "Unclear handwriting can lead to recognition errors.",
  ],
  [
    "ppe-detection-system",
    "SafeSite AI",
    3,
    "I built a visual review tool for spotting protective equipment in workplace photos.",
    "Python,YOLO,FastAPI,Netlify",
    "Reviewing site photos manually makes it easy to miss protective equipment.",
    "Site image|YOLOv8|Detection review",
    "The web interface sends an image to a FastAPI service. The detector identifies visible equipment for a reviewer.",
    "Hidden equipment may go undetected. A person must review safety decisions.",
  ],
  [
    "vehicle-number-plate-recognition",
    "Number Plate Reader",
    3,
    "I built an app that locates vehicle plates and reads the registration text.",
    "Python,YOLO,OCR,Streamlit",
    "A registration plate often occupies only a small area of a vehicle photo.",
    "Vehicle photo|Crop and enhance|OCR",
    "A pretrained YOLO11s detector finds plates. The application crops each region and enhances it before text recognition.",
    "Blur and glare can obscure individual characters.",
  ],
  [
    "currency-note-recognition",
    "Currency Recognition",
    3,
    "I classify Pakistani rupee and Afghan afghani banknotes by currency and denomination.",
    "Python,ResNet-50,Streamlit,Hugging Face,Netlify",
    "Banknote identification requires distinguishing both the currency and the value.",
    "Note image|ResNet-50|Denomination",
    "The classifier uses transfer learning with ResNet-50. The project includes a local Streamlit interface and a separate hosted architecture.",
    "Classification does not establish whether a note is genuine.",
  ],
];
export const verified = records.map(
  (
    [slug, title, phase, summary, tags, problem, flow, solution, limitations],
    i,
  ) => ({
    slug,
    title,
    phase,
    summary,
    tags: tags.split(","),
    flow: flow.split("|"),
    featured: i < 3,
    verified: true,
    github: profile.github + "/" + slug,
    demo: "",
    image: "",
    before: "",
    after: "",
    sections: {
      "The problem": problem,
      "How it works": solution,
      Limitations: limitations,
    },
  }),
);
// EDIT PROJECT LINKS HERE. An empty string hides the button.
const demos = {
  "ai-ad-maker": "",
  "parking_lot-space-detection": "",
  "pakistan-law-helper": "",
  "careerbridge-ai-resume-maker": "",
  "handwritten-notes-to-digital-text": "",
  "ppe-detection-system": "",
  "vehicle-number-plate-recognition": "",
  "currency-note-recognition": "",
};
for (const card of verified) card.demo = demos[card.slug] || "";

// NEW CARD: copy the block inside this comment below the closing star-slash.
// Phase numbers 1 to 6 follow the journey order. Use a unique lowercase slug.
/*
verified.push({
  slug: "my-new-project",
  title: "My new project",
  phase: 4,
  summary: "Describe what the app does and who uses it.",
  tags: ["Python", "Streamlit"],
  flow: ["Input", "Processing", "Output"],
  featured: false,
  verified: true,
  github: "",
  demo: "",
  image: "",
  before: "",
  after: "",
  sections: {
    "The problem": "",
    "How it works": "",
    "Limitations": "",
  },
});
*/
export const samples = [
  "Retail Sales Performance Dashboard",
  "Customer Support Resolution Analysis",
  "E-commerce Customer Behavior Analysis",
  "Student Performance Insights",
  "Employee Attrition Prediction",
  "Used Car Price Estimation",
  "Weather Forecasting System",
  "Customer Churn Prediction",
  "Intelligent Document Scanner",
  "Parking Space Occupancy Detection",
  "Road Damage Detection",
  "Currency Recognition System",
  "AI Resume and Cover Letter Assistant",
  "Document Question Answering System",
  "Multilingual Knowledge Assistant",
  "AI Content Repurposing Application",
  "Multi-Agent Website Builder",
  "AI Research Assistant",
  "Social Media Content Agent",
  "AI Presentation Designer",
  "E-commerce Product Listing Automation",
  "WhatsApp Sales Assistant",
  "Intelligent Calendar and Task Automation",
  "Social Media Publishing Workflow",
].map((title, i) => {
  const phase = Math.floor(i / 4) + 1;
  return {
    title,
    phase,
    slug: "sample-" + (i + 1),
    summary:
      "Illustrative concept for the " +
      phases[phase - 1][0] +
      " phase. No completed work is claimed.",
    tags: phases[phase - 1][4].split(" · "),
    verified: false,
    featured: false,
    github: "",
    demo: "",
    image: "",
    before: "",
    after: "",
    sections: {},
    flow: ["Input", "Proposed approach", "Output"],
  };
});
export const projects = profile.demoMode
  ? [...verified, ...samples]
  : verified.filter((p) => p.verified);

