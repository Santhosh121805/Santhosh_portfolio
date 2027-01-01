import { motion } from "framer-motion";
import React from "react";

// Define Type
interface Skill {
  name: string;
  image: string;
}

const Speciality: React.FC = () => {
  const skills: Skill[] = [
    { name: "Cloud", image: "/images/cloud.jpg" },
    { name: "AWS", image: "/images/aws.webp" },
    { name: "Azure", image: "/images/azure.jpg" },
    { name: "Docker", image: "/images/docker.png" },
    { name: "Kubernetes", image: "/images/kubernetes.png" },
    { name: "Git", image: "/images/git.png" },
    { name: "Figma", image: "/images/figma.svg" },
    { name: "Web3", image: "/images/web3.jpg" },
    { name: "Unity", image: "/images/unity.png" },
    { name: "Huggingface", image: "/images/huggingface.jpg" },
    { name: "OpenAI", image: "/images/openai.webp" },
    { name: "LlamaIndex", image: "/images/llamaindex.png" },
    { name: "Gen AI", image: "/images/genai.png" },
  ];

  return (
    <section className="py-20 px-6 md:px-12 lg:px-20">
      <div className="container mx-auto">

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-center mb-14"
        >
          My <span className="text-neon">Speciality</span>
        </motion.h2>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-8 gap-10 justify-items-center">
          {skills.map((skill: Skill, index: number) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.7 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              whileHover={{ scale: 1.1 }}
              className="flex flex-col items-center space-y-3"
            >
              <div className="w-20 h-20 md:w-24 md:h-24 rounded-xl bg-card border border-neon/30 flex items-center justify-center overflow-hidden hover:border-neon transition-all duration-300">
                <img
                  src={skill.image}
                  alt={skill.name}
                  className="w-full h-full object-contain opacity-85 hover:opacity-100 transition-opacity p-1"
                />
              </div>
              <p className="text-center text-sm md:text-base font-semibold text-white tracking-wide">
                {skill.name}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Speciality;
