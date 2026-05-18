import React from "react";

const skillGroups = [
  {
    title: "Aptitude Training",
    skills: [
      "Quantitative Aptitude",
      "Vedic Mathematics",
      "Logical Reasoning",
      "Analytical Skills",
    ],
  },
  {
    title: "Placement Preparation",
    skills: [
      "Mock Interviews",
      "Verbal Reasoning",
      "Problem Solving",
      "Communication",
    ],
  },
  {
    title: "Professional Expertise",
    skills: [
      "Training Strategy",
      "Student Mentoring",
      "Career Guidance",
      "Leadership",
    ],
  },
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="relative overflow-hidden px-6 py-28 bg-[#050816] text-white"
    >
      {/* Background Effects */}
      <div className="absolute top-[-120px] left-[-120px] w-[320px] h-[320px] bg-[#ce93d8] opacity-20 blur-[120px] rounded-full"></div>

      <div className="absolute bottom-[-120px] right-[-120px] w-[320px] h-[320px] bg-[#ce93d8] opacity-20 blur-[120px] rounded-full"></div>

      <div className="absolute inset-0 opacity-[0.04] bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:70px_70px]"></div>

      <div className="relative z-10 max-w-7xl mx-auto">
        
        {/* Heading */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-xl text-[#ce93d8] text-sm font-medium mb-6">
            🎯 Professional Training Expertise
          </div>

          <h2 className="text-5xl md:text-7xl font-black leading-tight mb-6">
            My{" "}
            <span className="bg-gradient-to-r from-[#ce93d8] via-[#e1bee7] to-white bg-clip-text text-transparent">
              Expertise
            </span>
          </h2>

          <p className="max-w-3xl mx-auto text-lg md:text-xl text-gray-400 leading-8">
            Specialized in aptitude training, placement preparation,
            reasoning development and analytical coaching with
            over 26 years of professional experience.
          </p>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-8">
          {skillGroups.map((group, index) => (
            <div
              key={index}
              className="
              group relative overflow-hidden
              rounded-[32px]
              border border-white/10
              bg-white/5
              backdrop-blur-2xl
              p-10
              shadow-2xl
              hover:-translate-y-3
              hover:border-[#ce93d8]/40
              hover:shadow-[#ce93d8]/20
              transition-all duration-500
              "
            >
              {/* Hover Overlay */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-20 transition duration-500 bg-gradient-to-br from-[#ce93d8] to-[#e1bee7]"></div>

              {/* Top Glow */}
              <div className="absolute -top-20 -right-20 w-40 h-40 bg-[#ce93d8] opacity-20 blur-[80px] rounded-full"></div>

              <h3 className="text-3xl font-extrabold mb-5 bg-gradient-to-r from-[#ce93d8] via-[#e1bee7] to-white bg-clip-text text-transparent">
                {group.title}
              </h3>

              <div className="grid grid-cols-2 gap-4">
                {group.skills.map((skill, i) => (
                  <div
                    key={i}
                    className="
                    group/skill
                    flex items-center justify-center
                    rounded-2xl
                    border border-white/10
                    bg-[#111827]/70
                    backdrop-blur-xl
                    p-5
                    hover:border-[#ce93d8]/50
                    hover:scale-110
                    transition-all duration-300
                    cursor-pointer
                    "
                  >
                    {skill}
                  </div>
                ))}
              </div>

              <div className="mt-10 pt-6 border-t border-white/10">
                <p className="text-sm text-[#ce93d8] font-medium">
                  Head of Trainings & Placements
                </p>

                <p className="text-gray-500 text-sm mt-1">
                  Scope Global Skills University
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom line */}
        <div className="mt-24 flex justify-center">
          <div className="w-40 h-1 rounded-full bg-gradient-to-r from-[#ce93d8] via-[#e1bee7] to-white"></div>
        </div>

      </div>
    </section>
  );
}