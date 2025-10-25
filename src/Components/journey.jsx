import React from "react";
import founder from "../assets/Founder.jpeg"

const FoundersJourney = () => {
  return (
    <section id='founder' className="bg-[#fdfbf8] py-16">
      {/* Container */}
      <div className="max-w-5xl mx-auto px-4">
        {/* Heading */}
        <h2 className="text-4xl font-brand uppercase font-bold text-center mb-12">
          Our Founder’s Journey
        </h2>

        {/* Founder Section */}
        <div className="flex flex-col md:flex-row items-center md:items-start gap-10">
          {/* Image */}
          <div className="flex-shrink-0">
            <img
              src = {founder}
              alt="Founder"
              className="w-56 h-56 object-cover rounded-full border-4 border-gray-200 shadow-md"
            />
          </div>

          {/* Content */}
          <div className="flex-1">
            <h3 className="text-2xl font-heading font-semibold mb-3">Adv. Vedang Ashtekar</h3>
            <p className="text-gray-700 font-body mb-8 leading-relaxed">
              A visionary leader with a passion for justice, Adv. Ashtekar
              founded Verdict Venture & Associates to deliver innovative legal
              solutions.
            </p>

            {/* Timeline */}
            <div className="space-y-8 border-l-2 border-gray-300 pl-6 relative">
              {/* Timeline Item 1 */}
              <div className="relative">
                <div className="absolute -left-4 top-0 w-3 h-3 bg-gray-700 rounded-full"></div>
                <h4 className="font-semibold font-heading text-lg">B.A LL.B</h4>
                <p className="text-gray-600 font-body ">
                  Marathwada Mitra Mandal's Shankar Rao Chavan Law College
                </p>
              </div>

              {/* Timeline Item 2 */}
              <div className="relative">
                <div className="absolute -left-4 top-0 w-3 h-3 bg-gray-700 rounded-full"></div>
                <h4 className="font-semibold font-heading text-lg">LL.M in Business Law</h4>
                <p className="text-gray-600 font-body ">MIT WPU</p>
              </div>

              {/* Timeline Item 3 */}
              <div className="relative">
                <div className="absolute -left-4 top-0 w-3 h-3 bg-gray-700 rounded-full"></div>
                <h4 className="font-semibold font-heading text-lg">
                  Diploma in Para-Legal Practices
                </h4>
                <p className="text-gray-600 font-body ">
                  Indian Institution of Legal Studies <br />
                  New Delhi, India
                </p>
              </div>

              {/* Timeline Item 4 */}
              <div className="relative">
                <div className="absolute -left-4 top-0 w-3 h-3 bg-gray-700 rounded-full"></div>
                <h4 className="font-semibold font-heading text-lg">Diploma in Cyber Law</h4>
                <p className="text-gray-600 font-body ">
                  Asian School of Cyber Law (Correspondence)<br />
                  Mumbai, Maharashtra <br />
                  Affiliated to Government Law College, Mumbai
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FoundersJourney;
