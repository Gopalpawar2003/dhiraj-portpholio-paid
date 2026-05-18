import React from "react";

import {
  FaChalkboardTeacher,
  FaUniversity,
  FaBrain,
  FaAward,
  FaUsers,
  FaChartLine,
} from "react-icons/fa";

const highlights = [
  {
    icon: <FaChalkboardTeacher />,
    title: "Expert Aptitude Trainer",
    desc: "Over 26 years of experience in Quantitative Aptitude, Vedic Mathematics, Logical Reasoning, and Competitive Exam Training.",
  },

  {
    icon: <FaUniversity />,
    title: "Placement Leadership",
    desc: "Leading training and placement operations as Head of Trainings & Placements at Scope Global Skills University.",
  },

  {
    icon: <FaBrain />,
    title: "Competitive Exam Coaching",
    desc: "Successfully trained students for Bank PO, Clerk, SSC, Railway, PSC, and other government examinations.",
  },

  {
    icon: <FaAward />,
    title: "Award Winning Faculty",
    desc: "Recognized with multiple honors including Best Faculty of the Year and Faculty of the Month awards.",
  },

  {
    icon: <FaUsers />,
    title: "Student Mentorship",
    desc: "Guided thousands of students through placement preparation, interview readiness, and career development.",
  },

  {
    icon: <FaChartLine />,
    title: "Assessment & Analytics",
    desc: "Specialized in student assessment, progress monitoring, data interpretation, and training module development.",
  },
];

function HighlightCard({ item }) {
  return (
    <div className="group relative overflow-hidden rounded-[32px] border border-white/10 bg-white/5 backdrop-blur-2xl p-8 hover:-translate-y-3 transition-all duration-500 hover:border-[#ce93d8]/40 hover:shadow-2xl hover:shadow-[#ce93d8]/20">

      {/* Glow */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-500 bg-gradient-to-br from-[#ce93d8]/10 via-[#e1bee7]/10 to-white/5"></div>

      {/* Icon */}
      <div className="relative z-10 w-20 h-20 rounded-3xl flex items-center justify-center text-4xl text-[#ce93d8] bg-gradient-to-br from-[#ce93d8]/20 to-[#e1bee7]/20 border border-white/10 shadow-xl mb-8 group-hover:scale-110 transition duration-500">
        {item.icon}
      </div>

      {/* Title */}
      <h3 className="relative z-10 text-2xl font-bold text-white mb-4">
        {item.title}
      </h3>

      {/* Description */}
      <p className="relative z-10 text-gray-400 leading-8">
        {item.desc}
      </p>

      {/* Hover Border */}
      <div className="absolute inset-0 rounded-[32px] border border-transparent group-hover:border-[#ce93d8]/30 transition duration-500"></div>

    </div>
  );
}

export default function WhyWorkWithMe() {
  return (
    <section
      id="highlights"
      className="relative overflow-hidden py-28 bg-[#050816]"
    >

      {/* Background Glow */}
      <div className="absolute top-[-120px] left-[-120px] w-[320px] h-[320px] bg-[#ce93d8] opacity-20 blur-[120px] rounded-full"></div>

      <div className="absolute bottom-[-120px] right-[-120px] w-[320px] h-[320px] bg-[#ce93d8] opacity-20 blur-[120px] rounded-full"></div>

      {/* Grid */}
      <div className="absolute inset-0 opacity-[0.04] bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:70px_70px]"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">

        {/* Heading */}
        <div className="text-center mb-20">

          <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-xl text-[#ce93d8] text-sm font-medium mb-6">
            🚀 Why Students Trust Me
          </div>

          <h2 className="text-5xl md:text-7xl font-black text-white mb-6">
            Transforming{" "}

            <span className="bg-gradient-to-r from-[#ce93d8] via-[#e1bee7] to-white bg-clip-text text-transparent">
              Careers
            </span>

          </h2>

          <p className="max-w-4xl mx-auto text-lg md:text-xl text-gray-400 leading-8">
            Dedicated to empowering students with the right aptitude,
            reasoning, and placement preparation skills through
            structured mentorship and practical strategies.
          </p>

        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8">
          {highlights.map((item, index) => (
            <HighlightCard key={index} item={item} />
          ))}
        </div>

        {/* Bottom Stats */}
        <div className="grid md:grid-cols-3 gap-8 mt-24">

          {[
            ["26+","Years of Teaching Experience"],
            ["5000+","Students Mentored & Trained"],
            ["15x","Faculty Recognition Awards"]
          ].map((stat,index)=>(
            <div
            key={index}
            className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-2xl p-8 text-center hover:-translate-y-2 hover:border-[#ce93d8]/30 hover:shadow-[#ce93d8]/20 hover:shadow-xl transition duration-300"
            >

              <h3 className="text-5xl font-black bg-gradient-to-r from-[#ce93d8] via-[#e1bee7] to-white bg-clip-text text-transparent">
                {stat[0]}
              </h3>

              <p className="mt-3 text-gray-400">
                {stat[1]}
              </p>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}