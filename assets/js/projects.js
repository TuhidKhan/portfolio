// ONE object per project. Copy a whole block from { to }, to add a card.
// Use a unique slug. Keep it stable so shared links keep working.
// 1 Analytics | 2 ML | 3 Vision | 4 Generative AI | 5 Agents | 6 Automation
// Empty demo or github links hide the corresponding buttons.
// Optional screenshot: image: "assets/images/my-app.jpg"
// The first three featured cards appear on the homepage.
window.projects = [
  // AI Ad Maker
  {
    slug: "ai-ad-maker",
    title: "AI Ad Maker",
    phase: 4,
    summary:
      "I turn one product photo and a short description into a narrated 720p video for small shops.",
    tags: ["Python", "Node.js", "FFmpeg"],
    flow: ["Product photo", "Narration", "MP4 rendering"],
    featured: true,
    verified: true,
    github: "https://github.com/TuhidKhan/ai-ad-maker",
    demo: "",
    image: "",
    before: "",
    after: "",
    sections: {
      "The problem":
        "Small shops may have a product photo but no video editing setup.",
      "How it works":
        "FFmpeg combines the visual and audio tracks into a downloadable video.",
      Limitations:
        "The demo processes one job at a time. Access and provider spending need limits before public use.",
    },
  },

  // Smart Parking
  {
    slug: "parking_lot-space-detection",
    title: "Smart Parking",
    phase: 3,
    summary:
      "I use computer vision to identify open, occupied and partially occupied parking bays.",
    tags: ["Python", "YOLO", "Streamlit"],
    flow: ["Parking image", "YOLOv8", "Occupancy map"],
    featured: true,
    verified: true,
    github: "https://github.com/TuhidKhan/parking_lot-space-detection",
    demo: "",
    image: "",
    before: "",
    after: "",
    sections: {
      "The problem":
        "A partially blocked space can look empty in a simple vehicle count.",
      "How it works":
        "A fine-tuned detector locates parking bays. The dashboard distinguishes three occupancy states so a person can review each space.",
      Limitations:
        "The result describes the supplied image. It cannot guarantee a space is still open.",
    },
  },

  // Pakistan Law Helper
  {
    slug: "pakistan-law-helper",
    title: "Pakistan Law Helper",
    phase: 4,
    summary:
      "I built a search tool that answers questions about Pakistani law and checks the sections it cites.",
    tags: ["Python", "Streamlit", "ChromaDB", "Gemini", "Groq", "RAG", "BM25"],
    flow: ["Legal question", "Hybrid search", "Citation check"],
    featured: true,
    verified: true,
    github: "https://github.com/TuhidKhan/pakistan-law-helper",
    demo: "",
    image: "",
    before: "",
    after: "",
    sections: {
      "The problem":
        "A fluent answer is hard to trust if the reader cannot locate its source.",
      "How it works":
        "ChromaDB finds related passages and BM25 matches exact terms. Gemini or Groq generates the answer. A separate check validates section references.",
      Limitations:
        "Section checks cannot guarantee the interpretation is correct. This tool is for information only.",
    },
  },

  // CareerBridge
  {
    slug: "careerbridge-ai-resume-maker",
    title: "CareerBridge",
    phase: 4,
    summary:
      "I built a tool that drafts a résumé and cover letter from a job listing and the applicant’s background.",
    tags: ["Python", "FastAPI", "Next.js", "Tailwind CSS", "Gemini", "Groq"],
    flow: ["Job and profile", "FastAPI", "Draft documents"],
    featured: false,
    verified: true,
    github: "https://github.com/TuhidKhan/careerbridge-ai-resume-maker",
    demo: "",
    image: "",
    before: "",
    after: "",
    sections: {
      "The problem":
        "Applicants need to highlight relevant experience for each opening.",
      "How it works":
        "A Next.js interface sends the job and candidate details to a Python backend. If Gemini is unavailable, the backend can try Groq.",
      Limitations:
        "Applicants should check every detail before sending a draft.",
    },
  },

  // Handwriting to Text
  {
    slug: "handwritten-notes-to-digital-text",
    title: "Handwriting to Text",
    phase: 3,
    summary:
      "I convert photos of handwritten notes into searchable, editable text.",
    tags: ["Python", "OpenCV", "EasyOCR", "OCR"],
    flow: ["Note photo", "OpenCV", "Editable text"],
    featured: false,
    verified: true,
    github: "https://github.com/TuhidKhan/handwritten-notes-to-digital-text",
    demo: "",
    image: "",
    before: "",
    after: "",
    sections: {
      "The problem":
        "Handwritten notes are difficult to search or reuse in a document.",
      "How it works":
        "OpenCV prepares the image before EasyOCR recognizes the writing. The result can be edited instead of retyping the whole page.",
      Limitations: "Unclear handwriting can lead to recognition errors.",
    },
  },

  // SafeSite AI
  {
    slug: "ppe-detection-system",
    title: "SafeSite AI",
    phase: 3,
    summary:
      "I built a visual review tool for spotting protective equipment in workplace photos.",
    tags: ["Python", "YOLO", "FastAPI", "Netlify"],
    flow: ["Site image", "YOLOv8", "Detection review"],
    featured: false,
    verified: true,
    github: "https://github.com/TuhidKhan/ppe-detection-system",
    demo: "",
    image: "",
    before: "",
    after: "",
    sections: {
      "The problem":
        "Reviewing site photos manually makes it easy to miss protective equipment.",
      "How it works":
        "The web interface sends an image to a FastAPI service. The detector identifies visible equipment for a reviewer.",
      Limitations:
        "Hidden equipment may go undetected. A person must review safety decisions.",
    },
  },

  // Number Plate Reader
  {
    slug: "vehicle-number-plate-recognition",
    title: "Number Plate Reader",
    phase: 3,
    summary:
      "I built an app that locates vehicle plates and reads the registration text.",
    tags: ["Python", "YOLO", "OCR", "Streamlit"],
    flow: ["Vehicle photo", "Crop and enhance", "OCR"],
    featured: false,
    verified: true,
    github: "https://github.com/TuhidKhan/vehicle-number-plate-recognition",
    demo: "",
    image: "",
    before: "",
    after: "",
    sections: {
      "The problem":
        "A registration plate often occupies only a small area of a vehicle photo.",
      "How it works":
        "A pretrained YOLO11s detector finds plates. The application crops each region and enhances it before text recognition.",
      Limitations: "Blur and glare can obscure individual characters.",
    },
  },

  // Currency Recognition
  {
    slug: "currency-note-recognition",
    title: "Currency Recognition",
    phase: 3,
    summary:
      "I classify Pakistani rupee and Afghan afghani banknotes by currency and denomination.",
    tags: ["Python", "ResNet-50", "Streamlit", "Hugging Face", "Netlify"],
    flow: ["Note image", "ResNet-50", "Denomination"],
    featured: false,
    verified: true,
    github: "https://github.com/TuhidKhan/currency-note-recognition",
    demo: "",
    image: "",
    before: "",
    after: "",
    sections: {
      "The problem":
        "Banknote identification requires distinguishing both the currency and the value.",
      "How it works":
        "The classifier uses transfer learning with ResNet-50. The project includes a local Streamlit interface and a separate hosted architecture.",
      Limitations:
        "Classification does not establish whether a note is genuine.",
    },
  },
];
