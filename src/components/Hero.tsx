import { motion } from "framer-motion";
import { FaLinkedin, FaGithub, FaTwitter, FaYoutube, FaInstagram } from "react-icons/fa";
import HexFrame from "./HexFrame";
import GlowButton from "./GlowButton";

const Hero = () => {
  const socialLinks = [
    { icon: FaLinkedin, url: "#" },
    { icon: FaGithub, url: "#" },
    { icon: FaTwitter, url: "#" },
    { icon: FaYoutube, url: "#" },
    { icon: FaInstagram, url: "#" },
  ];

  return (
    <section className="min-h-screen flex items-center justify-center px-6 md:px-12 lg:px-20 pt-20">
      <div className="container mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <h2 className="text-xl md:text-2xl font-heading font-semibold text-foreground">
              Hola, It's Me
            </h2>
            
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-heading font-bold text-foreground leading-tight">
              Azar
            </h1>
            
            <h3 className="text-2xl md:text-4xl font-heading font-bold text-foreground">
              And I'm a <span className="text-neon">Microsoft</span>
            </h3>
            
            <p className="text-base md:text-lg text-muted-foreground max-w-xl leading-relaxed">
              In the binary ballet, where code whispers tales untold,
              I'm a dev++author, crafting dreams in pixels
              and stories in code.
            </p>

            {/* Social Icons */}
            <div className="flex gap-4 pt-4">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={index}
                  href={social.url}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 * index }}
                  className="w-12 h-12 rounded-full border-2 border-neon flex items-center justify-center text-neon hover:bg-neon hover:text-background transition-all duration-300"
                >
                  <social.icon className="text-xl" />
                </motion.a>
              ))}
            </div>

            {/* CTA Button */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="pt-6"
            >
              <GlowButton>தமிழ் நண்றும் பிறர் தர வாரா</GlowButton>
            </motion.div>
          </motion.div>

          {/* Right Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex justify-center lg:justify-end"
          >
            <HexFrame size="lg">
              <img
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=1000&fit=crop"
                alt="Azar - Developer Portrait"
                className="w-full h-full object-cover"
              />
            </HexFrame>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
