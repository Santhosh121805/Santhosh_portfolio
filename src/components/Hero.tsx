import { motion } from "framer-motion";
import { FaLinkedin, FaGithub, FaTwitter, FaInstagram } from "react-icons/fa";
import HexFrame from "./HexFrame";
import GlowButton from "./GlowButton";

const Hero = () => {
  const socialLinks = [
    { icon: FaLinkedin, url: "https://www.linkedin.com/in/santhosh-s-9a7251308" },
    { icon: FaGithub, url: "https://github.com/Santhosh121805" },
    { icon: FaTwitter, url: "https://x.com/Santhos05312808" },
    { icon: FaInstagram, url: "https://www.instagram.com/ssanthoshs418/" },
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
            <h2 className="text-xl md:text-2xl font-heading font-semibold text-foreground text-white">
              Hello World, It's Me
            </h2>

            <h1 className="text-5xl md:text-7xl lg:text-8xl font-heading font-bold text-foreground text-white leading-tight">
              Santhosh S
            </h1>

            <h3 className="text-2xl md:text-4xl font-heading font-bold text-foreground text-white">
              And I'm a GenAI, ML & Cloud Developer
            </h3>

            <div className="text-base md:text-lg text-muted-foreground max-w-xl leading-relaxed space-y-3">
              <p>
                I build intelligent cloud architectures,
                deploy scalable services with Kubernetes,
                and create AI-powered applications that solve real problems.
              </p>

              <p>
                Passionate about automation, distributed systems, and full-stack innovation.
              </p>
            </div>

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
              <GlowButton>
                <strong>Nothing beats hardwork</strong>
              </GlowButton>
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
                {/* image updated - trigger HMR */}
                <img
                  src="/images/portrait.jpeg"
                  onError={(e) => (e.currentTarget.src = "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=1000&fit=crop")}
                  alt="Santhosh S - Developer Portrait"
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
