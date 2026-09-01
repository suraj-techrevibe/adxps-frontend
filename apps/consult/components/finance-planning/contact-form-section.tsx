import React from "react";

export default function ContactFormSection() {
  return (
    <section className="relative w-full py-20 bg-[#d9c59a] overflow-hidden">
      {/* Background Geometric Pattern */}
      <div
        className="absolute inset-0 opacity-30 pointer-events-none"
        style={{
          backgroundImage: `
            radial-gradient(circle at center, transparent 10px, rgba(42, 42, 90, 0.2) 11px, transparent 12px),
            radial-gradient(circle at center, transparent 10px, rgba(42, 42, 90, 0.2) 11px, transparent 12px)
          `,
          backgroundSize: "80px 80px",
          backgroundPosition: "0 0, 40px 40px",
        }}
      ></div>

      <div className="relative z-10 mx-auto max-w-[80rem] px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left Column: Images */}
          <div className="relative w-full h-[400px] md:h-[500px]">
            {/* Top Right Teal Circle + Small Image */}
            <div className="absolute top-0 right-4 md:right-10 z-20">
              <div className="w-40 h-40 md:w-48 md:h-48 bg-[#2A9D8F] rounded-full flex items-center justify-center">
                <div className="w-36 h-36 md:w-44 md:h-44 bg-white rounded-lg overflow-hidden rotate-12 shadow-xl border-4 border-white">
                  <img
                    src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=200"
                    alt="Top view of desk"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Main Large Image */}
            <div className="absolute bottom-0 left-0 w-2/3 md:w-3/4 bg-white p-3 rounded-[2rem] shadow-2xl">
              <div className="w-full h-[300px] md:h-[360px] rounded-[1.5rem] overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=500"
                  alt="Two advisors talking"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Top Left Orange Gradient Square */}
            <div className="absolute -top-10 left-0 w-24 h-24 md:w-32 md:h-32 rounded-[2rem] transform -rotate-12 bg-gradient-to-br from-[#F29120] to-[#2A2A5A] shadow-xl z-10"></div>

            {/* Bottom Left Orange Gradient Square */}
            <div className="absolute bottom-0 left-4 md:left-10 w-28 h-28 md:w-36 md:h-36 rounded-[2rem] transform rotate-12 bg-gradient-to-br from-[#2A2A5A] to-[#F29120] shadow-xl z-20"></div>
          </div>

          {/* Right Column: Form */}
          <div className="w-full">
            <div className="mb-10">
              <h2 className="text-3xl md:text-4xl font-bold text-[#2A2A5A] mb-3">
                Send Us a Message
              </h2>
              <p className="text-lg text-[#6a6a7b]">
                Fill up the form and one of our financial advisers will{" "}
                <br className="hidden md:block" />
                contact you via email.
              </p>
            </div>

            {/* Form Container */}
            <div className="border border-[#2A2A5A] rounded-2xl p-6 md:p-8 bg-transparent">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-8">
                {/* Full Name */}
                <div className="relative">
                  <label className="absolute -top-2.5 left-3 bg-[#d9c59a] px-2 text-xs font-medium text-[#2A2A5A] z-10">
                    Full Name
                  </label>
                  <input
                    type="text"
                    placeholder="Enter your name"
                    className="w-full bg-transparent border border-[#2A2A5A] rounded-lg px-4 py-3 text-[#2A2A5A] placeholder-[#6a6a7b] focus:outline-none focus:ring-2 focus:ring-[#2A2A5A]/20"
                  />
                </div>

                {/* Contact Number */}
                <div className="relative">
                  <label className="absolute -top-2.5 left-3 bg-[#d9c59a] px-2 text-xs font-medium text-[#2A2A5A] z-10">
                    Contact Number
                  </label>
                  <input
                    type="text"
                    placeholder="Enter your number"
                    className="w-full bg-transparent border border-[#2A2A5A] rounded-lg px-4 py-3 text-[#2A2A5A] placeholder-[#6a6a7b] focus:outline-none focus:ring-2 focus:ring-[#2A2A5A]/20"
                  />
                </div>

                {/* Email */}
                <div className="relative">
                  <label className="absolute -top-2.5 left-3 bg-[#d9c59a] px-2 text-xs font-medium text-[#2A2A5A] z-10">
                    Email
                  </label>
                  <input
                    type="email"
                    placeholder="Enter email address"
                    className="w-full bg-transparent border border-[#2A2A5A] rounded-lg px-4 py-3 text-[#2A2A5A] placeholder-[#6a6a7b] focus:outline-none focus:ring-2 focus:ring-[#2A2A5A]/20"
                  />
                </div>

                {/* Address */}
                <div className="relative">
                  <label className="absolute -top-2.5 left-3 bg-[#d9c59a] px-2 text-xs font-medium text-[#2A2A5A] z-10">
                    Address
                  </label>
                  <input
                    type="text"
                    placeholder="Enter your address"
                    className="w-full bg-transparent border border-[#2A2A5A] rounded-lg px-4 py-3 text-[#2A2A5A] placeholder-[#6a6a7b] focus:outline-none focus:ring-2 focus:ring-[#2A2A5A]/20"
                  />
                </div>

                {/* Message */}
                <div className="relative md:col-span-2">
                  <label className="absolute -top-2.5 left-3 bg-[#d9c59a] px-2 text-xs font-medium text-[#2A2A5A] z-10">
                    Anything else you&apos;d like us to know?
                  </label>
                  <textarea
                    rows={5}
                    placeholder="A brief intro about yourself.."
                    className="w-full bg-transparent border border-[#2A2A5A] rounded-lg px-4 py-3 text-[#2A2A5A] placeholder-[#6a6a7b] focus:outline-none focus:ring-2 focus:ring-[#2A2A5A]/20 resize-none"
                  ></textarea>
                </div>
              </div>

              {/* Button */}
              <div className="mt-8 flex justify-end">
                <button className="bg-[#E88A23] hover:bg-[#d67a16] transition-colors text-white font-semibold tracking-wide px-10 py-4 rounded-lg shadow-md">
                  SEND MESSAGE
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
