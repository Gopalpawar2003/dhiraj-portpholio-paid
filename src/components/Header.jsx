import React, { useState, useEffect } from "react";
import logo from "../logo.png";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [isDark, setIsDark] = useState(true);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);

    const stored = localStorage.getItem("theme");

    if (stored === "light") {
      document.documentElement.classList.remove("dark");
      setIsDark(false);
    } else {
      document.documentElement.classList.add("dark");
      setIsDark(true);
    }

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleTheme = () => {
    const next = !isDark;
    setIsDark(next);

    if (next) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  };

  const handleNavigation = (href) => {
    setOpen(false);

    if (href === "#") {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
      return;
    }

    const section = document.querySelector(href);

    if (section) {
      section.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  const navLinks = [
    { name: "Home", href: "#" },
    { name: "About", href: "#about" },
    { name: "Certifications", href: "#projects" },
    { name: "Education", href: "#education" },
    { name: "Experience", href: "#experience" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
          scrolled
            ? "py-4 bg-[#2a1d2d]/80 backdrop-blur-2xl border-b border-[#ce93d8]/20 shadow-2xl"
            : "py-6 bg-transparent"
        }`}
      >
        {/* Glow */}
        <div className="absolute top-[-80px] left-[-80px] w-[250px] h-[250px] bg-[#ce93d8]/20 blur-[120px] rounded-full"></div>

        <div className="absolute top-[-80px] right-[-80px] w-[250px] h-[250px] bg-[#ce93d8]/15 blur-[120px] rounded-full"></div>

        <div className="relative max-w-7xl mx-auto px-6 flex items-center justify-between">

          {/* Logo */}
          <div
            onClick={() => handleNavigation("#")}
            className="flex items-center gap-4 cursor-pointer group"
          >
            <div className="relative">

              <div className="absolute inset-0 rounded-full bg-[#ce93d8] blur-xl opacity-70 group-hover:scale-125 transition duration-500"></div>

              <img
                src={logo}
                alt="Dhiraj"
                className="relative w-14 h-14 rounded-full object-cover border-2 border-[#ce93d8]/40 shadow-2xl group-hover:rotate-6 transition duration-500"
              />
            </div>

            <div>
              <h1 className="text-2xl font-bold text-white">
                Dhiraj Prasad
              </h1>

              <p className="text-sm text-[#ce93d8]">
                Head - Training & Placements
              </p>
            </div>
          </div>

          {/* Desktop Menu */}
          <nav className="hidden lg:flex items-center gap-4">

            <div className="flex items-center gap-2 px-3 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-xl">

              {navLinks.map((link,index)=>(
                <button
                  key={index}
                  onClick={()=>handleNavigation(link.href)}
                  className="group relative px-4 py-2 text-gray-300 hover:text-white transition"
                >
                  {link.name}

                  <span className="absolute left-1/2 -bottom-1 h-[2px] w-0 bg-[#ce93d8] transition-all duration-500 group-hover:w-[70%] group-hover:left-[15%]">
                  </span>

                </button>
              ))}

            </div>

            {/* Resume */}
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 rounded-full bg-gradient-to-r from-[#b96bc9] to-[#ce93d8] text-white font-semibold shadow-xl hover:scale-105 transition duration-300"
            >
              Resume
            </a>

            {/* Theme */}
            <button
              onClick={toggleTheme}
              className="w-12 h-12 rounded-full bg-white/5 border border-white/10 text-white hover:border-[#ce93d8] hover:rotate-180 transition duration-500"
            >
              {isDark ? "🌙" : "☀️"}
            </button>

          </nav>

          {/* Mobile */}
          <button
            onClick={()=>setOpen(!open)}
            className="lg:hidden w-12 h-12 rounded-full bg-white/10 border border-white/10 text-white"
          >
            {open ? "✕" : "☰"}
          </button>

        </div>

      </header>

      {/* Sidebar */}

      <div
        className={`fixed top-0 right-0 h-screen w-[80%] max-w-sm bg-[#2a1d2d]/95 backdrop-blur-2xl border-l border-[#ce93d8]/20 z-40 transform transition-all duration-500 ${
          open ? "translate-x-0":"translate-x-full"
        }`}
      >

        <div className="absolute top-20 right-[-60px] w-[200px] h-[200px] bg-[#ce93d8]/20 blur-[100px] rounded-full"></div>

        <div className="flex flex-col items-center justify-center h-full gap-8">

          {navLinks.map((link,index)=>(
            <button
              key={index}
              onClick={()=>handleNavigation(link.href)}
              className="text-2xl text-gray-300 hover:text-[#ce93d8] transition"
            >
              {link.name}
            </button>
          ))}

          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-3 rounded-full bg-gradient-to-r from-[#b96bc9] to-[#ce93d8] text-white font-semibold"
          >
            Download Resume
          </a>

        </div>

      </div>
    </>
  );
}