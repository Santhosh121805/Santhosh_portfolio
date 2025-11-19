import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Speciality from "@/components/Speciality";
import Contributions from "@/components/Contributions";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <Hero />
      <About />
      <Speciality />
      <Contributions />
      <Footer />
    </div>
  );
};

export default Index;
