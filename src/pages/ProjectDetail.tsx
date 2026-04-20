import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, ExternalLink, Github } from "lucide-react";

interface ProjectData {
  id: string;
  title: string;
  image: string;
  description: string;
  fullDescription: string;
  repo: string;
  live: string;
  technologies: string[];
  features: string[];
  challenges: string[];
}

const projectsData: ProjectData[] = [
  {
    id: "devplanet",
    title: "Dev/Planet",
    image: "/images/Devplanet.png",
    description: "A comprehensive developer community platform where programmers can connect, share projects, and collaborate on innovative solutions.",
    fullDescription: "Dev/Planet is a cutting-edge developer community platform designed to bridge the gap between programmers worldwide. The platform facilitates seamless project sharing, collaborative coding sessions, and knowledge exchange among developers of all skill levels. Built with modern web technologies, it offers real-time communication, project showcasing, and mentorship opportunities.",
    repo: "https://github.com/Santhosh121805/Dev-planet",
    live: "https://dev-planet-c6b7ja65b-ssanthoshs418-gmailcoms-projects.vercel.app/?_vercel_share=NpoGS89yun5dv2YV80XK3ncSCEiBp8dP",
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
    ]
  },
  {
    id: "codeguard",
    title: "Code Guard",
    image: "/images/code-guard.png",
    description: "AI-powered code security analyzer that detects vulnerabilities and provides intelligent recommendations for secure coding practices.",
    fullDescription: "Code Guard is an advanced AI-powered security analysis tool that helps developers identify and fix security vulnerabilities in their code. Using machine learning algorithms and static code analysis, it provides real-time feedback and recommendations to improve code security and follow best practices.",
    repo: "https://github.com/Santhosh121805/Code-guard",
    live: "https://v0-code-guardian-ai-design-cwjr07nr3.vercel.app/",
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
    ]
  },
  {
    id: "lumisight",
    title: "Lumisight",
    image: "/images/lumisight.png",
    description: "Advanced retina vision care application providing AI-driven diagnostics and personalized treatment recommendations.",
    fullDescription: "Lumisight is a revolutionary healthcare application that leverages computer vision and AI to provide early detection and diagnosis of retinal diseases. The platform offers comprehensive vision analysis, personalized treatment plans, and continuous monitoring capabilities for healthcare professionals and patients.",
    repo: "https://github.com/Santhosh121805/lumisight",
    live: "https://retinamate-vision-care-fbmhu0ygx.vercel.app?_vercel_share=XZsleLUHooeC7AeSLbn8e8TeyyREMkgG",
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
    ]
  },
  {
    id: "basedcredit",
    title: "based.credit",
    image: "/images/based.credit.png",
    description: "Decentralized credit scoring system built on blockchain technology, providing transparent and fair financial assessments.",
    fullDescription: "based.credit is a revolutionary decentralized finance (DeFi) platform that creates transparent and fair credit scoring using blockchain technology. The system eliminates traditional banking intermediaries while providing secure, immutable credit assessments based on verifiable on-chain data.",
    repo: "https://github.com/Santhosh121805/based.credit",
    live: "https://trust-ai-weave-bdlo2kxci-ssanthoshs418-gmailcoms-projects.vercel.app/",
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
    ]
  },
  {
    id: "tripai",
    title: "Trip.AI",
    image: "/images/trip.ai.png",
    description: "Intelligent travel planning assistant that creates personalized itineraries using AI and real-time data analysis.",
    fullDescription: "Trip.AI is an intelligent travel companion that revolutionizes trip planning through artificial intelligence. The platform analyzes user preferences, budget constraints, and real-time data to create personalized travel itineraries, book accommodations, and provide local recommendations for an unforgettable travel experience.",
    repo: "https://github.com/Santhosh121805/TripAI_Repilt",
    live: "https://tripai-repilt.onrender.com/",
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
    ]
  }
];

const ProjectDetail: React.FC = () => {
  const { projectId } = useParams<{ projectId: string }>();
  const navigate = useNavigate();

  const project = projectsData.find(p => p.id === projectId);

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-foreground mb-4">Project Not Found</h1>
          <button
            onClick={() => navigate('/')}
            className="bg-neon text-background px-6 py-2 rounded-lg font-semibold"
          >
            Go Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-6 md:px-12 lg:px-20 py-20">
        <motion.button
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          onClick={() => navigate('/')}
          className="flex items-center gap-2 text-neon hover:text-neon/80 mb-8 transition-colors"
        >
          <ArrowLeft size={20} />
          Back to Home
        </motion.button>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <img
              src={project.image}
              alt={project.title}
              className="w-full rounded-xl shadow-2xl"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="space-y-6"
          >
            <h1 className="text-4xl md:text-5xl font-heading font-bold text-foreground">
              {project.title}
            </h1>

            <p className="text-lg text-muted-foreground leading-relaxed">
              {project.fullDescription}
            </p>

            <div className="flex gap-4">
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 bg-neon text-background px-6 py-3 rounded-lg font-semibold hover:bg-neon/90 transition-colors"
              >
                <ExternalLink size={18} />
                Live Demo
              </a>
              <a
                href={project.repo}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 border border-neon text-neon px-6 py-3 rounded-lg font-semibold hover:bg-neon/10 transition-colors"
              >
                <Github size={18} />
                View Code
              </a>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mt-16 grid md:grid-cols-3 gap-8"
        >
          <div className="space-y-4">
            <h3 className="text-2xl font-heading font-bold text-foreground">
              Technologies
            </h3>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech, index) => (
                <span
                  key={index}
                  className="px-3 py-1 bg-neon/10 text-neon rounded-full border border-neon/30 text-sm"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-2xl font-heading font-bold text-foreground">
              Key Features
            </h3>
            <ul className="space-y-2">
              {project.features.map((feature, index) => (
                <li key={index} className="flex items-start gap-2 text-muted-foreground">
                  <span className="text-neon mt-1">•</span>
                  {feature}
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4">
            <h3 className="text-2xl font-heading font-bold text-foreground">
              Challenges Solved
            </h3>
            <ul className="space-y-2">
              {project.challenges.map((challenge, index) => (
                <li key={index} className="flex items-start gap-2 text-muted-foreground">
                  <span className="text-neon mt-1">•</span>
                  {challenge}
                </li>
              ))}
            </ul>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default ProjectDetail;