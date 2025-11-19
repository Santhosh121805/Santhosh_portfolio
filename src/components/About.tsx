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
                src="https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=600&h=600&fit=crop"
                alt="Azar Speaking"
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
                Your friendly neighborhood ServiceNow sorcerer at Eviden! As a Developer Recognized as Microsoft MVP in 
                Artificial Intelligence, I also have expertise in Java and scripting, i also have expertise in AI and ML and azure 
                services, as a C# Corner MVP and Microsoft Community Champion, I juggle code like a wizard juggles 
                spells. When I'm not taming the tech dragons. As a mentor, I sprinkle Techy dust on aspiring tech 
                enthusiasts, because let's face it, coding should be enchanting! Right? 🧙
              </p>
              
              <p>
                Wordsmithing in blogs, tech books, and international stages – I'm on a mission to make tech as 
                entertaining as a comedy show. Join my geeky gala, where learning feels like a laughter-filled 
                rollercoaster. Let's code, crack jokes, and conquer the tech universe together!
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
