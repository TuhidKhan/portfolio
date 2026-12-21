// Each phase: title, explanation, icon, progress, technologies
window.phases = [
  [
    "Data Analytics",
    "Clean data, explore patterns and communicate findings visually.",
    "chart-column",
    "",
    "SQL · Pandas"
  ],
  [
    "Machine Learning",
    "Compare predictive models and test them on unseen data.",
    "network",
    "",
    "Scikit-learn · XGBoost"
  ],
  [
    "Computer Vision",
    "Detect objects, read text and classify images.",
    "scan-line",
    "",
    "OpenCV · YOLO"
  ],
  [
    "Generative AI",
    "Ground answers in documents and generate useful content.",
    "sparkles",
    "Completed",
    "Gemini · RAG"
  ],
  [
    "AI Agents",
    "Coordinate tools and delegate tasks between agents.",
    "workflow",
    "Next",
    "Tool calling · Orchestration"
  ],
  [
    "AI Automation",
    "Connect applications with approval steps and automated workflows.",
    "zap",
    "",
    "APIs · Webhooks"
  ]
];
// Each service: title, summary, enabled, optional technology filter
window.services = [
  [
    "Data Analytics",
    "Turn messy records into clear charts and reports.",
    false
  ],
  [
    "Machine Learning",
    "Build predictive models and test their performance on new data.",
    false
  ],
  [
    "Computer Vision",
    "Read handwritten notes, recognize banknotes and locate objects in photos.",
    true
  ],
  [
    "Generative AI",
    "Build document search tools and turn product photos into narrated videos.",
    true
  ],
  [
    "AI Agents",
    "Coordinate tasks across tools with human oversight.",
    false
  ],
  [
    "AI Automation",
    "Connect apps to automate repeated tasks.",
    false
  ],
  [
    "Full Stack AI Development",
    "Connect a web interface to an AI model through a backend API.",
    true,
    "FastAPI"
  ],
  [
    "Deployment and Integration",
    "Connect model services to hosted web apps.",
    true,
    "Netlify"
  ]
];
// Technology groups
window.groups = {
  "AI & Data": "Python,OpenCV,YOLO,EasyOCR,ResNet-50,OCR",
  "Generative AI & Agents": "Gemini,Groq,RAG,ChromaDB,BM25",
  "Development": "Next.js,FastAPI,Streamlit,Node.js,Tailwind CSS",
  "Automation & Integrations": "FFmpeg,FastAPI",
  "Deployment & Tools": "Netlify,Hugging Face,GitHub"
};