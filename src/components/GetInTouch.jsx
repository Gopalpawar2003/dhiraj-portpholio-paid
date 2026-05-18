import React from "react";
import {
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaLinkedin,
  FaPaperPlane,
} from "react-icons/fa";

function ContactItem({ label, value, icon }) {
  return (
    <div className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 backdrop-blur-2xl p-6 transition-all duration-500 hover:-translate-y-2 hover:border-[#ce93d8]/40 hover:shadow-[0_0_30px_rgba(206,147,216,.15)]">

      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 bg-gradient-to-br from-[#ce93d8]/10 to-[#e1bee7]/10 transition duration-500"></div>

      <div className="relative z-10 flex items-start gap-5">

        <div className="relative">

          <div className="absolute inset-0 rounded-2xl bg-[#ce93d8] blur-lg opacity-50"></div>

          <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl bg-[#ce93d8]/10 border border-white/10 text-[#ce93d8] text-2xl">
            {icon}
          </div>

        </div>

        <div>

          <p className="text-sm uppercase tracking-[3px] text-gray-500 mb-2">
            {label}
          </p>

          <h3 className="text-lg md:text-xl font-semibold text-white">
            {value}
          </h3>

        </div>

      </div>

    </div>
  );
}

export default function GetInTouch() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden py-28 bg-[#1B1023]"
    >

      {/* Glow */}

      <div className="absolute top-[-120px] left-[-120px] w-[320px] h-[320px] bg-[#ce93d8]/15 blur-[120px] rounded-full"></div>

      <div className="absolute bottom-[-120px] right-[-120px] w-[320px] h-[320px] bg-[#e1bee7]/10 blur-[120px] rounded-full"></div>

      {/* Grid */}

      <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:70px_70px]"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">

        {/* Heading */}

        <div className="text-center mb-20">

          <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white/5 border border-white/10 text-[#ce93d8] mb-6">

            🚀 Let's Connect

          </div>

          <h2 className="text-5xl md:text-7xl font-black text-white">

            Get In{" "}

            <span className="bg-gradient-to-r from-[#ce93d8] via-[#e1bee7] to-white bg-clip-text text-transparent">

              Touch

            </span>

          </h2>

          <p className="max-w-3xl mx-auto text-lg text-gray-400 mt-6 leading-8">
            Have a project idea or want to connect? Feel free to reach out.
          </p>

        </div>

        {/* Main Grid */}

        <div className="grid lg:grid-cols-2 gap-10">

          {/* Left */}

          <div className="space-y-8">

            <ContactItem
              label="Email"
              value="dhiraj.karan@gmail.com"
              icon={<FaEnvelope />}
            />

            <ContactItem
              label="Phone"
              value="+91 9301192732"
              icon={<FaPhoneAlt />}
            />

            <ContactItem
              label="Location"
              value="Bhopal, Madhya Pradesh"
              icon={<FaMapMarkerAlt />}
            />

            {/* Social */}

            <div className="rounded-[32px] border border-white/10 bg-white/5 backdrop-blur-xl p-8">

              <h3 className="text-2xl font-bold text-white mb-6">
                Follow Me
              </h3>

              <div className="flex gap-5">

                <a
                  href="https://linkedin.com/in/dhiraj-prasad-745a7786"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative w-16 h-16 rounded-2xl flex items-center justify-center bg-white/5 border border-white/10 text-2xl text-white hover:scale-110 hover:border-[#ce93d8]/40 transition duration-500"
                >

                  <div className="absolute inset-0 rounded-2xl bg-[#ce93d8] opacity-0 group-hover:opacity-30 blur-lg transition duration-500"></div>

                  <FaLinkedin className="relative z-10" />

                </a>

              </div>

            </div>

          </div>

          {/* Form */}

          <div className="rounded-[36px] border border-white/10 bg-white/5 backdrop-blur-xl p-10">

            <h3 className="text-3xl font-bold text-white mb-3">

              Send Message

            </h3>

            <p className="text-gray-400 mb-8">

              Fill out the form and I'll get back to you.

            </p>

            <form
              className="grid gap-6"
              onSubmit={(e)=>e.preventDefault()}
            >

              {["Your Name","Your Email","Subject"].map((item)=>(
                <input
                  key={item}
                  placeholder={item}
                  className="rounded-2xl border border-white/10 bg-white/5 px-5 py-4 text-white outline-none focus:border-[#ce93d8] transition"
                />
              ))}

              <textarea
                rows="6"
                placeholder="Your Message"
                className="rounded-2xl border border-white/10 bg-white/5 px-5 py-4 text-white outline-none resize-none focus:border-[#ce93d8]"
              />

              <button
                type="submit"
                className="group rounded-2xl bg-gradient-to-r from-[#ce93d8] to-[#e1bee7] px-8 py-5 text-black font-bold hover:scale-[1.02] transition"
              >

                <span className="flex items-center justify-center gap-3">

                  Send Message

                  <FaPaperPlane className="group-hover:translate-x-1 transition"/>

                </span>

              </button>

            </form>

          </div>

        </div>

      </div>

    </section>
  );
}