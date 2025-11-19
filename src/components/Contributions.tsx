import { motion } from "framer-motion";
import { FaMicrophone, FaLaptopCode, FaUsers } from "react-icons/fa";

const Contributions = () => {
  const contributions = [
    {
      icon: FaMicrophone,
      title: "Speaking",
      description: "International conferences, tech meetups, and community events sharing knowledge and inspiring developers worldwide.",
    },
    {
      icon: FaLaptopCode,
      title: "Writing",
      description: "Technical blogs, tech books, and tutorials helping developers learn and master new technologies and best practices.",
    },
    {
      icon: FaUsers,
      title: "Mentoring",
      description: "Guiding aspiring developers, conducting workshops, and building thriving tech communities across the globe.",
    },
  ];

  return (
    <section id="contributions" className="py-24 px-6 md:px-12 lg:px-20">
      <div className="container mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-center mb-16"
        >
          How I <span className="text-neon">Contribute</span>
        </motion.h2>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {contributions.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              whileHover={{ y: -10 }}
              className="bg-card rounded-2xl p-8 border border-border hover:border-neon/50 transition-all duration-300"
            >
              <div className="flex flex-col items-center text-center space-y-6">
                <div className="w-20 h-20 rounded-full bg-neon/10 flex items-center justify-center border-2 border-neon">
                  <item.icon className="text-4xl text-neon" />
                </div>
                
                <h3 className="text-2xl font-heading font-bold text-foreground">
                  {item.title}
                </h3>
                
                <p className="text-muted-foreground leading-relaxed">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Contributions;
