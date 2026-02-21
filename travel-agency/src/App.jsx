import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function App() {
  const boxRef = useRef(null);
  const textRef = useRef(null);

  useEffect(() => {
    // Box animation
    gsap.from(boxRef.current, {
      y: -100,
      opacity: 0,
      duration: 1,
      ease: "power3.out",
    });

    // Text animation
    gsap.from(textRef.current, {
      scale: 0.5,
      opacity: 0,
      delay: 0.8,
      duration: 1,
      ease: "back.out(1.7)",
    });
  }, []);

  return (
    <div className="h-screen flex items-center justify-center bg-gradient-to-br from-sky-500 to-indigo-700">
      <div
        ref={boxRef}
        className="bg-white p-12 rounded-3xl shadow-2xl text-center"
      >
        <h1
          ref={textRef}
          className="text-4xl font-bold text-gray-800 mb-4"
        >
          GSAP + Tailwind 🚀
        </h1>

        <p className="text-gray-600">
          Your travel project is ready to build!
        </p>
      </div>
    </div>
  );
}