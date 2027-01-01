export interface Project {
  id: string;
  title: string;
  tagline: string;
  description: string;
  fullDescription: string;
  image: string;
  technologies: string[];
  features: string[];
  challenges: string[];
  repoUrl: string;
  liveUrl: string;
  year: string;
  role: string;
}

export const projects: Project[] = [
  {
    id: "ghostspend",
    title: "GhostSpend",
    tagline: "Impulse spending control, one day at a time.",
    description: "A five-screen Figma app that shows how likely a purchase is to be regretted and asks users to wait a day before buying.",
    fullDescription: "GhostSpend is a five-screen impulse spending control app designed in Figma. It helps users recognize impulse purchases, track the reason and cost of each ghost, choose to wait 24 hours or buy anyway, and celebrate money rescued as they make progress toward a savings goal.",
    image: "/images/ghostspend.png",
    technologies: ["Figma", "UI/UX Design", "Mobile App", "Prototyping"],
    features: [
      "Welcome screen with a clear, single primary action",
      "Monthly impulse spend tracking with reasons and costs",
      "Regret score before purchasing",
      "24-hour waiting prompt for impulse purchases",
      "Ghost details and progress tracking",
      "Savings goal progress and money rescued"
    ],
    challenges: [
      "Designing clear actions for every step of the decision flow",
      "Using colour to communicate warning and success states",
      "Keeping cards, shadows and buttons consistent across five screens"
    ],
    repoUrl: "https://github.com/Santhosh121805",
    liveUrl: "https://www.figma.com/",
    year: "2026",
    role: "UI/UX Designer"
  },
  {
    id: "devplanet",
    title: "Dev/Planet",
    tagline: "Where developers build worlds together.",
    description: "A comprehensive developer community platform where programmers can connect, share projects, and collaborate on innovative solutions.",
    fullDescription: "Dev/Planet is a cutting-edge developer community platform designed to bridge the gap between programmers worldwide. The platform facilitates seamless project sharing, collaborative coding sessions, and knowledge exchange among developers of all skill levels. Built with modern web technologies, it offers real-time communication, project showcasing, and mentorship opportunities.",
    image: "/images/Devplanet.png",
    technologies: ["React", "Node.js", "MongoDB", "Express", "Socket.io", "JWT"],
    features: [
      "Real-time collaboration tools",
      "Project showcase gallery",
      "Developer networking",
      "Skill-based matching",
      "Live code sharing",
      "Community discussions"
    ],
    challenges: [
      "Implementing real-time collaboration features",
      "Scalable database design for large user base",
      "Optimizing performance for concurrent users"
    ],
    repoUrl: "https://github.com/Santhosh121805/Dev-planet",
    liveUrl: "https://dev-planet-c6b7ja65b-ssanthoshs418-gmailcoms-projects.vercel.app/?_vercel_share=NpoGS89yun5dv2YV80XK3ncSCEiBp8dP",
    year: "Year TBD",
    role: "Role TBD"
  },
  {
    id: "codeguard",
    title: "Code Guard",
    tagline: "Security intelligence for every line.",
    description: "AI-powered code security analyzer that detects vulnerabilities and provides intelligent recommendations for secure coding practices.",
    fullDescription: "Code Guard is an advanced AI-powered security analysis tool that helps developers identify and fix security vulnerabilities in their code. Using machine learning algorithms and static code analysis, it provides real-time feedback and recommendations to improve code security and follow best practices.",
    image: "/images/code-guard.png",
    technologies: ["Python", "AI/ML", "FastAPI", "React", "TensorFlow", "Docker"],
    features: [
      "AI-powered vulnerability detection",
      "Real-time code analysis",
      "Security recommendations",
      "OWASP compliance checking",
      "Integration with popular IDEs",
      "Detailed security reports"
    ],
    challenges: [
      "Training ML models for accurate vulnerability detection",
      "Reducing false positives in security analysis",
      "Creating intuitive user interface for complex security data"
    ],
    repoUrl: "https://github.com/Santhosh121805/Code-guard",
    liveUrl: "https://v0-code-guardian-ai-design-cwjr07nr3.vercel.app/",
    year: "Year TBD",
    role: "Role TBD"
  },
  {
    id: "lumisight",
    title: "Lumisight",
    tagline: "A clearer view of retinal health.",
    description: "Advanced retina vision care application providing AI-driven diagnostics and personalized treatment recommendations.",
    fullDescription: "Lumisight is a revolutionary healthcare application that leverages computer vision and AI to provide early detection and diagnosis of retinal diseases. The platform offers comprehensive vision analysis, personalized treatment plans, and continuous monitoring capabilities for healthcare professionals and patients.",
    image: "/images/lumisight.png",
    technologies: ["AI/ML", "Computer Vision", "Next.js", "TensorFlow", "Python", "OpenCV"],
    features: [
      "AI-powered retinal image analysis",
      "Early disease detection",
      "Personalized treatment recommendations",
      "Progress tracking and monitoring",
      "Healthcare provider dashboard",
      "Patient history management"
    ],
    challenges: [
      "Achieving high accuracy in medical image analysis",
      "Ensuring HIPAA compliance and data security",
      "Creating user-friendly interface for medical professionals"
    ],
    repoUrl: "https://github.com/Santhosh121805/lumisight",
    liveUrl: "https://retinamate-vision-care-fbmhu0ygx.vercel.app?_vercel_share=XZsleLUHooeC7AeSLbn8e8TeyyREMkgG",
    year: "Year TBD",
    role: "Role TBD"
  },
  {
    id: "basedcredit",
    title: "based.credit",
    tagline: "Credit, rebuilt without borders.",
    description: "Decentralized credit scoring system built on blockchain technology, providing transparent and fair financial assessments.",
    fullDescription: "based.credit is a revolutionary decentralized finance (DeFi) platform that creates transparent and fair credit scoring using blockchain technology. The system eliminates traditional banking intermediaries while providing secure, immutable credit assessments based on verifiable on-chain data.",
    image: "/images/based.credit.png",
    technologies: ["Blockchain", "Web3", "Solidity", "React", "Ethereum", "IPFS"],
    features: [
      "Decentralized credit scoring",
      "Blockchain-based verification",
      "Smart contract automation",
      "Transparent scoring algorithms",
      "Cross-chain compatibility",
      "DeFi lending integration"
    ],
    challenges: [
      "Ensuring security in smart contract development",
      "Creating fair and unbiased scoring algorithms",
      "Managing blockchain transaction costs and speed"
    ],
    repoUrl: "https://github.com/Santhosh121805/based.credit",
    liveUrl: "https://trust-ai-weave-bdlo2kxci-ssanthoshs418-gmailcoms-projects.vercel.app/",
    year: "Year TBD",
    role: "Role TBD"
  },
  {
    id: "tripai",
    title: "Trip.AI",
    tagline: "The journey begins with intelligence.",
    description: "Intelligent travel planning assistant that creates personalized itineraries using AI and real-time data analysis.",
    fullDescription: "Trip.AI is an intelligent travel companion that revolutionizes trip planning through artificial intelligence. The platform analyzes user preferences, budget constraints, and real-time data to create personalized travel itineraries, book accommodations, and provide local recommendations for an unforgettable travel experience.",
    image: "/images/trip.ai.png",
    technologies: ["AI/ML", "Python", "React", "APIs", "Natural Language Processing", "Flask"],
    features: [
      "AI-powered itinerary generation",
      "Real-time travel updates",
      "Personalized recommendations",
      "Budget optimization",
      "Multi-language support",
      "Weather integration"
    ],
    challenges: [
      "Integrating multiple travel APIs efficiently",
      "Creating accurate personalization algorithms",
      "Handling real-time data synchronization"
    ],
    repoUrl: "https://github.com/Santhosh121805/TripAI_Repilt",
    liveUrl: "https://tripai-repilt.onrender.com/",
    year: "Year TBD",
    role: "Role TBD"
  }
];
