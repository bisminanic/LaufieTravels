import { useEffect, useRef } from "react";
import { ArrowRight, MapPin, Bike, Clock, DollarSign } from "lucide-react";
import gsap from "gsap";
import heroImage from "../assets/hero-beach (1).jpg"; 

const HeroSection = () => {
  const sectionRef = useRef(null);
  const scriptRef = useRef(null);
  const headingRef = useRef(null);
  const buttonsRef = useRef(null);
  const searchRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: "power3.out" },
        delay: 0.5,
      });

      tl.from(scriptRef.current, {
        y: 40,
        opacity: 0,
        duration: 0.7,
      })
        .from(
          headingRef.current,
          { y: 60, opacity: 0, duration: 0.8 },
          "-=0.3"
        )
        .from(
          buttonsRef.current?.children || [],
          { y: 30, opacity: 0, duration: 0.5, stagger: 0.15 },
          "-=0.3"
        )
        .from(
          searchRef.current,
          { y: 60, opacity: 0, duration: 0.8 },
          "-=0.2"
        );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-[90vh] flex items-center"
    >
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Tropical beach paradise"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40" />
      </div>

      {/* Hero Content */}
      <div className="relative z-10 container mx-auto px-4 max-w-7xl pt-24">
        <p
          ref={scriptRef}
          className="text-xl md:text-2xl text-white/80 mb-3 font-pacifico"
        >
          Get unforgettable pleasure with us
        </p>

        <h1
          ref={headingRef}
          className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight max-w-6xl mb-8 font-poppins"
        >
          Explore beauty of the whole world
        </h1>

        <div ref={buttonsRef} className="flex items-center gap-4">
          <button className="flex items-center gap-2 bg-[hsl(var(--button-primary))] text-black font-medium px-7 py-3 rounded-full hover:brightness-95 transition-all">
            Explore Tours <ArrowRight className="w-4 h-4" />
          </button>

          <button className="flex items-center gap-2 border border-white/60 text-white font-medium px-7 py-3 rounded-full hover:bg-white/10 transition-all">
            Our Services <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Search Bar */}
      <div
        ref={searchRef}
        className="absolute -bottom-10 left-1/2 -translate-x-1/2 z-20 w-full max-w-4xl px-4"
      >
        <div className="bg-white rounded-xl shadow-xl p-4 flex flex-wrap lg:flex-nowrap items-center gap-3">

          {/* Destination */}
          <div className="flex items-center gap-2 flex-1 min-w-[150px] px-3 py-2 border-r border-gray-200">
            <MapPin className="w-4 h-4 text-[hsl(var(--button-primary))]" />
            <select className="bg-transparent text-sm text-gray-700 outline-none w-full cursor-pointer">
              <option>Destination</option>
              <option>Thailand</option>
              <option>Nepal</option>
              <option>Bali</option>
            </select>
          </div>

          {/* Activity */}
          <div className="flex items-center gap-2 flex-1 min-w-[150px] px-3 py-2 border-r border-gray-200">
            <Bike className="w-4 h-4 text-[hsl(var(--button-primary))]" />
            <select className="bg-transparent text-sm text-gray-700 outline-none w-full cursor-pointer">
              <option>Activity</option>
              <option>Trekking</option>
              <option>Diving</option>
              <option>Surfing</option>
            </select>
          </div>

          {/* Duration */}
          <div className="flex items-center gap-2 flex-1 min-w-[150px] px-3 py-2 border-r border-gray-200">
            <Clock className="w-4 h-4 text-[hsl(var(--button-primary))]" />
            <select className="bg-transparent text-sm text-gray-700 outline-none w-full cursor-pointer">
              <option>0 - 6 Days</option>
              <option>7 - 14 Days</option>
              <option>15+ Days</option>
            </select>
          </div>

          {/* Price */}
          <div className="flex items-center gap-2 flex-1 min-w-[150px] px-3 py-2">
            <DollarSign className="w-4 h-4 text-[hsl(var(--button-primary))]" />
            <select className="bg-transparent text-sm text-gray-700 outline-none w-full cursor-pointer">
              <option>$200 - $580</option>
              <option>$580 - $1000</option>
              <option>$1000+</option>
            </select>
          </div>

          <button className="bg-[hsl(var(--button-primary))] text-black font-medium px-8 py-3 rounded-lg hover:brightness-95 transition whitespace-nowrap">
            Search
          </button>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;