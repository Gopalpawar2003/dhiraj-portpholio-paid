import React from "react";

function CertificateCard({ c }) {
  return (
    <article className="group relative overflow-hidden rounded-[30px] bg-white/5 backdrop-blur-xl border border-white/10 shadow-2xl transition-all duration-500 hover:-translate-y-3 hover:border-[#ce93d8]/40 hover:shadow-[#ce93d8]/20">

      {/* Hover Glow */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-500 bg-gradient-to-br from-[#ce93d8]/10 via-[#d8a6e3]/10 to-[#b96bc9]/10"></div>

      {/* Top Icon */}
      <div className="relative h-40 flex items-center justify-center overflow-hidden">

        <div className="absolute inset-0 bg-gradient-to-br from-[#ce93d8]/20 via-transparent to-[#b96bc9]/20"></div>

        <div className="w-24 h-24 rounded-full bg-white/10 border border-white/10 flex items-center justify-center text-5xl shadow-2xl group-hover:scale-110 transition duration-500">
          📜
        </div>

        {/* Badge */}
        <div className="absolute top-4 left-4 px-4 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-[#f4d7fb] text-xs font-semibold tracking-wide shadow-lg">
          🎓 Certified
        </div>

      </div>

      {/* Content */}
      <div className="relative p-6 z-10">

        <h4 className="text-2xl font-bold text-white mb-3 group-hover:text-[#ce93d8] transition duration-300">
          {c.title}
        </h4>

        <p className="text-gray-400 leading-7 mb-5">
          {c.desc}
        </p>

        <div className="flex items-center gap-3 flex-wrap">

          <div className="px-4 py-2 rounded-full bg-white/10 text-sm text-gray-200 border border-white/10">
            📅 {c.date}
          </div>

          <span className="ml-auto text-xs px-3 py-1 rounded-full bg-white/10 border border-white/10 text-[#ce93d8] font-medium">
            {c.provider}
          </span>

        </div>
      </div>
    </article>
  );
}

export default function Certifications() {

  const certifications = [
    {
      title:"Aptitude for Placements: Quantitative Aptitude Tricks",
      desc:"Focused on quantitative aptitude techniques, shortcut tricks, and placement preparation strategies.",
      date:"04/2020",
      provider:"Udemy",
    },

    {
      title:"Become a Geometry Master",
      desc:"Comprehensive geometry certification covering problem-solving methods and mathematical concepts.",
      date:"06/2021",
      provider:"Udemy",
    },

    {
      title:"General Aptitude (Advanced)",
      desc:"Advanced aptitude certification covering reasoning, analytical skills, and problem-solving techniques.",
      date:"07/2022",
      provider:"StudySection",
    },

    {
      title:"Grade 10 Aptitude (Foundation)",
      desc:"Foundation course focused on aptitude building and conceptual understanding for students.",
      date:"07/2022",
      provider:"StudySection",
    },
  ];

  return (
    <section
      id="certifications"
      className="relative overflow-hidden px-8 py-24 bg-[#2a1d2d]"
    >

      {/* Background Glow */}
      <div className="absolute top-[-120px] left-[-120px] w-[320px] h-[320px] bg-[#ce93d8]/15 blur-[120px] rounded-full"></div>

      <div className="absolute bottom-[-120px] right-[-120px] w-[300px] h-[300px] bg-[#b96bc9]/15 blur-[120px] rounded-full"></div>

      {/* Grid Background */}
      <div className="absolute inset-0 opacity-[0.04] bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:70px_70px]"></div>

      <div className="relative z-10 max-w-7xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-16">

          <h3 className="text-4xl md:text-6xl font-extrabold bg-gradient-to-r from-[#ce93d8] via-[#f0d4f8] to-white bg-clip-text text-transparent">
            Certifications
          </h3>

          <p className="mt-5 text-gray-400 text-lg max-w-2xl mx-auto">
            Professional certifications and achievements focused on
            aptitude training, mathematics, reasoning and student development.
          </p>

        </div>

        <div className="grid gap-8 md:grid-cols-2">

          {certifications.map((c)=>(
            <CertificateCard
              key={c.title}
              c={c}
            />
          ))}

        </div>

      </div>

    </section>
  );
}