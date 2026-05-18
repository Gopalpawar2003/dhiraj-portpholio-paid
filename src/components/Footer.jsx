import React from "react";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#1B1023] border-t border-white/10 px-6 py-10">

      {/* Background Glow */}
      <div className="absolute top-[-100px] left-[-100px] w-[220px] h-[220px] bg-[#ce93d8]/15 blur-[120px] rounded-full"></div>

      <div className="absolute bottom-[-100px] right-[-100px] w-[220px] h-[220px] bg-[#e1bee7]/10 blur-[120px] rounded-full"></div>

      {/* Grid */}
      <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:70px_70px]"></div>

      <div className="relative z-10 max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">

        {/* Left Side */}

        <div className="text-center md:text-left">

          <h2 className="text-2xl font-black bg-gradient-to-r from-[#ce93d8] via-[#e1bee7] to-white bg-clip-text text-transparent">

            Dhiraj Prasad

          </h2>

          <p className="mt-2 text-sm text-gray-400">
            Head – Trainings & Placement Cell
          </p>

        </div>

        {/* Social Icons */}

        <div className="flex items-center gap-4">

          {/* LinkedIn */}

          <a
            href="https://www.linkedin.com/in/dhiraj-prasad-745a7786/"
            target="_blank"
            rel="noopener noreferrer"
            className="w-11 h-11 rounded-full border border-white/10 bg-white/5 backdrop-blur-xl flex items-center justify-center text-gray-300 hover:text-[#ce93d8] hover:border-[#ce93d8]/40 hover:scale-110 hover:shadow-[0_0_20px_rgba(206,147,216,.4)] transition duration-300"
          >

            <svg
              viewBox="0 0 24 24"
              fill="currentColor"
              className="w-5 h-5"
            >
              <path d="M19 3A2 2 0 0 1 21 5V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19V5A2 2 0 0 1 5 3H19ZM8.34 17V10.5H6.26V17H8.34ZM7.3 9.4A1.21 1.21 0 1 0 7.3 7a1.2 1.2 0 0 0 0 2.4ZM17.75 17V13.4C17.75 11.46 16.72 10.26 14.9 10.26C13.97 10.26 13.38 10.77 13.11 11.25V10.5H11.02V17H13.11V13.7C13.11 12.83 13.28 11.98 14.35 11.98C15.41 11.98 15.43 12.97 15.43 13.76V17H17.75Z"/>
            </svg>

          </a>

          {/* Email */}

          <a
            href="mailto:kp015770@gmail.com"
            className="w-11 h-11 rounded-full border border-white/10 bg-white/5 backdrop-blur-xl flex items-center justify-center text-gray-300 hover:text-[#ce93d8] hover:border-[#ce93d8]/40 hover:scale-110 hover:shadow-[0_0_20px_rgba(206,147,216,.4)] transition duration-300"
          >

            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              className="w-5 h-5"
            >
              <path d="M4 6h16v12H4z"/>
              <path d="m4 7 8 6 8-6"/>
            </svg>

          </a>

        </div>

      </div>

      {/* Bottom */}

      <div className="relative z-10 mt-8 pt-6 border-t border-white/10 text-center">

        <p className="text-sm text-gray-500">

          © {new Date().getFullYear()} Dhiraj Prasad | All Rights Reserved

        </p>

      </div>

    </footer>
  );
}