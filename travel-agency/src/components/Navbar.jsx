import { useEffect, useRef, useState } from "react";
import { ChevronDown, ArrowRight, Menu, X } from "lucide-react";
import gsap from "gsap";
import svgImg from "../assets/Vector 2.svg";

const navItems = [
  {
    label: "Home",
    hasDropdown: true,
    subMenu: ["Home 1", "Home 2", "Home 3"],
  },
  { label: "About Us", hasDropdown: false },
  {
    label: "Destinations",
    hasDropdown: true,
    subMenu: ["Europe", "Asia", "Dubai", "Maldives"],
  },
  { label: "Services", hasDropdown: false },
  {
    label: "Trip",
    hasDropdown: true,
    subMenu: ["Adventure", "Luxury", "Family"],
  },
  { label: "Contact Us", hasDropdown: false },
];

const Navbar = () => {
  const navRef = useRef(null);
  const logoRef = useRef(null);
  const linksRef = useRef(null);
  const ctaRef = useRef(null);

  const [mobileOpen, setMobileOpen] = useState(false);
const [openDropdown, setOpenDropdown] = useState(null);
  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.from(logoRef.current, { x: -80, opacity: 0, duration: 0.8 })
        .from(
          linksRef.current?.children,
          { y: -20, opacity: 0, duration: 0.4, stagger: 0.06 },
          "-=0.4",
        )
        .from(
          ctaRef.current,
          { scale: 0.8, opacity: 0, duration: 0.5 },
          "-=0.2",
        );
    }, navRef);

    return () => ctx.revert();
  }, []);

  // Dropdown animation handlers
  const handleEnter = (el) => {
    if (!el) return;

    gsap.killTweensOf(el);

    gsap.set(el, { display: "block" });

    gsap.fromTo(
      el,
      {
        opacity: 0,
        scale: 0.95,
      },
      {
        opacity: 1,
        scale: 1,
        duration: 0.25,
        ease: "power2.out",
      },
    );
  };

  const handleLeave = (el) => {
    if (!el) return;

    gsap.killTweensOf(el);

    gsap.to(el, {
      opacity: 0,
      scale: 0.95,
      duration: 0.2,
      ease: "power2.in",
      onComplete: () => {
        gsap.set(el, { display: "none" });
      },
    });
  };

  return (
    <header ref={navRef} className="absolute top-0 left-0 right-0 z-50">
      <nav className="relative flex items-center justify-between h-[61px] bg-white shadow-sm  lg:pr-10">
        {/* LEFT SIDE */}
        <div className="flex items-center gap-10">
          {/* Logo */}
          <div ref={logoRef} className="relative">
            <img src={svgImg} alt="Laufie Logo Shape" />
            <span className="absolute inset-0 flex items-center justify-center text-[26px] font-black">
              Laufie
            </span>
          </div>

          {/* Desktop Navigation */}
          <ul ref={linksRef} className="hidden lg:flex items-center gap-8">
            {navItems.map((item) => {
              let dropdownRef = null;

              return (
                <li
                  key={item.label}
                  className="relative"
                  onMouseEnter={() =>
                    item.hasDropdown && handleEnter(dropdownRef)
                  }
                  onMouseLeave={() =>
                    item.hasDropdown && handleLeave(dropdownRef)
                  }
                >
                  <button
                    className="flex items-center gap-1 text-[15px] font-medium 
                    text-[var(--textcolorRandom)] 
                    hover:text-[hsl(var(--button-primary))] 
                    transition-colors duration-300"
                  >
                    {item.label}
                    {item.hasDropdown && <ChevronDown className="w-4 h-4" />}
                  </button>

                  {item.hasDropdown && (
                    <div
                      ref={(el) => (dropdownRef = el)}
                      className="absolute left-0 mt-4 w-56
  bg-white rounded-xl shadow-lg
  border border-[hsl(var(--button-primary)/0.3)]
  overflow-hidden hidden"
                      style={{ opacity: 0 }}
                    >
                      {item.subMenu.map((sub, i) => (
                        <a
                          key={i}
                          href="#"
                          className="
                            block px-6 py-3 text-sm font-medium
                            text-gray-700
                            transition-all duration-300 ease-in-out
                            border-l-4 border-transparent
                            hover:border-[hsl(var(--button-primary))]
                            hover:bg-[hsl(var(--button-primary)/0.15)]
                            hover:text-black
                          "
                        >
                          {sub}
                        </a>
                      ))}
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        </div>

        {/* RIGHT SIDE */}
        <div className="flex items-center gap-4">
          {/* CTA */}
          <button
            ref={ctaRef}
            className="
              hidden md:flex items-center gap-2 
              bg-[hsl(var(--button-primary))] 
              hover:bg-[hsl(var(--button-primary-hover))]
              text-black 
              text-sm font-semibold 
              px-6 py-2 
              rounded-full 
              transition-colors duration-300
            "
          >
            Request A Quote
            <ArrowRight className="w-4 h-4" />
          </button>

          {/* Mobile Toggle */}
          <button
            className="lg:hidden pr-5"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X /> : <Menu />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
     {mobileOpen && (
  <div className="lg:hidden bg-white shadow-md px-6 py-6 space-y-4">
    {navItems.map((item, index) => (
      <div key={item.label}>
        <button
          onClick={() =>
            item.hasDropdown &&
            setOpenDropdown(openDropdown === index ? null : index)
          }
          className="w-full flex justify-between items-center font-medium text-left "
        >
          {item.label}
          {item.hasDropdown && (
            <ChevronDown
              className={`transition-transform duration-300 ${
                openDropdown === index ? "rotate-180" : ""
              }`}
            />
          )}
        </button>

        {/* Only open when clicked */}
        {item.hasDropdown && openDropdown === index && (
          <div className="mt-2 ml-4 space-y-2">
            {item.subMenu.map((sub, i) => (
              <a
                key={i}
                href="#"
                className="
                  block text-sm text-gray-600 
                  transition-all duration-200
                  border-l-4 border-transparent
                  hover:border-[hsl(var(--button-primary))]
                  hover:text-[hsl(var(--button-primary))]
                  hover:pl-3
                "
              >
                {sub}
              </a>
            ))}
          </div>
        )}
      </div>
    ))}
  </div>
)}
    </header>
  );
};

export default Navbar;
