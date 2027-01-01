import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Speciality from "@/components/Speciality";
import MyProjects from "@/components/myprojects";
import Contributions from "@/components/Contributions";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <Hero />
      <About />
      <Speciality />
      <MyProjects />
      <Contributions />
    </div>
  );
};

export default Index;
