import { motion } from "framer-motion";

const Speciality = () => {
  const certifications = [
    { name: "Azure Fundamentals", image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=200&h=200&fit=crop" },
    { name: "Azure AI Fundamentals", image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=200&h=200&fit=crop" },
    { name: "Azure Developer", image: "https://images.unsplash.com/photo-1667372393119-3d4c48d07fc9?w=200&h=200&fit=crop" },
    { name: "DevOps Engineer", image: "https://images.unsplash.com/photo-1667372335937-d03be6fb0a9c?w=200&h=200&fit=crop" },
    { name: "Azure IoT Developer", image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=200&h=200&fit=crop" },
    { name: "GitHub Copilot", image: "https://images.unsplash.com/photo-1618401471353-b98afee0b2eb?w=200&h=200&fit=crop" },
    { name: "Microsoft Specialist", image: "https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?w=200&h=200&fit=crop" },
    { name: "GitHub Actions", image: "https://images.unsplash.com/photo-1556075798-4825dfaaf498?w=200&h=200&fit=crop" },
    { name: "Power Platform", image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=200&h=200&fit=crop" },
    { name: "Azure DevOps", image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=200&h=200&fit=crop" },
    { name: "Cloud Architecture", image: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=200&h=200&fit=crop" },
    { name: "Technical Leadership", image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=200&h=200&fit=crop" },
    { name: "Community Champion", image: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=200&h=200&fit=crop" },
  ];

  return (
    <section className="py-24 px-6 md:px-12 lg:px-20">
      <div className="container mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-center mb-16"
        >
          My <span className="text-neon">Speciality</span>
        </motion.h2>

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-6 lg:gap-8">
          {certifications.map((cert, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              whileHover={{ scale: 1.1 }}
              className="flex items-center justify-center"
            >
              <div className="w-24 h-24 md:w-28 md:h-28 rounded-xl bg-card border border-neon/30 flex items-center justify-center overflow-hidden hover:border-neon transition-all duration-300">
                <img
                  src={cert.image}
                  alt={cert.name}
                  className="w-full h-full object-cover opacity-80 hover:opacity-100 transition-opacity"
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Speciality;
