


import HeroSection from "../components/HeroSection";
import Navbar from "../components/Navbar";

const Index = () => {
  return (
    <div className="min-h-screen bg-[hsl(var(--background))] text-[hsl(var(--foreground))]">
      <Navbar />
      <HeroSection /> 
      <div className="pt-16">
        {/* <PopularDestinations /> */}
      </div>
    </div>
  );
};

export default Index;
