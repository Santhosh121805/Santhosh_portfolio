import { motion } from "framer-motion";
import HexFrame from "./HexFrame";

const About = () => {
  return (
    <section id="about" className="min-h-screen flex items-center justify-center px-6 md:px-12 lg:px-20 py-24">
      <div className="container mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex justify-center lg:justify-start"
          >
            <HexFrame size="md" glowIntensity="medium">
               <img
                  src="/images/portrait2.jpeg"
                  onError={(e) => (e.currentTarget.src = "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=1000&fit=crop")}
                  alt="Santhosh S - Developer Portrait"
                  className="w-full h-full object-cover"
                />
              
            </HexFrame>
          </motion.div>

          {/* Right Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold">
              About <span className="text-neon">Me</span>
            </h2>
            
            <div className="space-y-4 text-muted-foreground text-base md:text-lg leading-relaxed">
              <p>
                I’m a developer skilled in GenAI , AI/ML, Azure, Java, Python, JavaScript, and full-stack engineering, currently building cloud-ready intelligent solutions.
                I’ve built platforms across AI healthcare, decentralized finance, blockchain credit scoring, intelligent code analysis, and travel automation.
                Passionate about creating scalable systems and mentoring the next generation of developers.
              </p>
              
              <p>
                From hackathons and developer meetups to volunteering and mentoring, I stay deeply involved in the tech community. I enjoy helping students, contributing to events, and learning from diverse teams and real challenges.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
