import React from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

interface ProjectProps {
  id: string;
  title: string;
  image: string;
  description: string;
  repo: string;
  live: string;
  technologies: string[];
}

const projects: ProjectProps[] = [
  {
    id: "devplanet",
    title: "Dev/Planet",
    image: "/images/Devplanet.png",
    description: "A comprehensive developer community platform where programmers can connect, share projects, and collaborate on innovative solutions.",
    repo: "https://github.com/Santhosh121805/Dev-planet",
    live: "https://dev-planet-c6b7ja65b-ssanthoshs418-gmailcoms-projects.vercel.app/?_vercel_share=NpoGS89yun5dv2YV80XK3ncSCEiBp8dP",
    technologies: ["React", "Node.js", "MongoDB", "Express"]
  },
  {
    id: "codeguard",
    title: "Code Guard",
    image: "/images/code-guard.png",
    description: "AI-powered code security analyzer that detects vulnerabilities and provides intelligent recommendations for secure coding practices.",
    repo: "https://github.com/Santhosh121805/Code-guard",
    live: "https://v0-code-guardian-ai-design-cwjr07nr3.vercel.app/",
    technologies: ["Python", "AI/ML", "FastAPI", "React"]
  },
  {
    id: "lumisight",
    title: "Lumisight",
    image: "/images/lumisight.png",
    description: "Advanced retina vision care application providing AI-driven diagnostics and personalized treatment recommendations.",
    repo: "https://github.com/Santhosh121805/lumisight",
    live: "https://retinamate-vision-care-fbmhu0ygx.vercel.app?_vercel_share=XZsleLUHooeC7AeSLbn8e8TeyyREMkgG",
    technologies: ["AI/ML", "Computer Vision", "Next.js", "TensorFlow"]
  },
  {
    id: "basedcredit",
    title: "based.credit",
    image: "/images/based.credit.png",
    description: "Decentralized credit scoring system built on blockchain technology, providing transparent and fair financial assessments.",
    repo: "https://github.com/Santhosh121805/based.credit",
    live: "https://trust-ai-weave-bdlo2kxci-ssanthoshs418-gmailcoms-projects.vercel.app/",
    technologies: ["Blockchain", "Web3", "Solidity", "React"]
  },
  {
    id: "tripai",
    title: "Trip.AI",
    image: "/images/trip.ai.png",
    description: "Intelligent travel planning assistant that creates personalized itineraries using AI and real-time data analysis.",
    repo: "https://github.com/Santhosh121805/TripAI_Repilt",
    live: "https://tripai-repilt.onrender.com/",
    technologies: ["AI/ML", "Python", "React", "APIs"]
  }
];

const MyProjects: React.FC = () => {
  const navigate = useNavigate();

  const handleViewProject = (projectId: string) => {
    navigate(`/project/${projectId}`);
  };

  return (
    <section id="projects" className="py-20 px-6 md:px-12 lg:px-20">
      <div className="container mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-center mb-14"
        >
          My <span className="text-neon">Projects</span>
        </motion.h2>

        <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-card border border-border rounded-xl overflow-hidden hover:border-neon/50 transition-all duration-300 group"
            >
              <div className="relative overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
              
              <div className="p-6 space-y-4">
                <h3 className="text-xl font-heading font-bold text-foreground">
                  {project.title}
                </h3>
                
                <p className="text-muted-foreground text-sm line-clamp-3">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.slice(0, 3).map((tech, idx) => (
                    <span
                      key={idx}
                      className="px-2 py-1 bg-neon/10 text-neon text-xs rounded-full border border-neon/30"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.technologies.length > 3 && (
                    <span className="px-2 py-1 bg-muted/20 text-muted-foreground text-xs rounded-full">
                      +{project.technologies.length - 3} more
                    </span>
                  )}
                </div>
                
                <div className="flex gap-3">
                  <button
                    onClick={() => handleViewProject(project.id)}
                    className="flex-1 bg-neon text-background font-semibold py-2 px-4 rounded-lg hover:bg-neon/90 transition-colors duration-200"
                  >
                    View Details
                  </button>
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 border border-neon text-neon rounded-lg hover:bg-neon/10 transition-colors duration-200"
                  >
                    Live Demo
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MyProjects;
