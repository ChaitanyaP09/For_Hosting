import React from "react";
import { Link } from "react-router-dom";
import { skills } from "../../data"; // <-- Adjust path if needed

const SkillsGrid = () => {
  return (
    <section id='skills' className="bg-[#f9f9f9] py-16">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl font-brand uppercase font-bold text-center mb-10">
          Our Practice Areas
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {skills.map((skill, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-6 shadow-md hover:shadow-2xl hover:border hover:border-gray-300 transition-all duration-300"
            >
              <img
                src={skill.icon}
                alt={skill.title}
                className="w-16 h-16 mb-4 mx-auto"
              />
              <Link to={`/skill/${index}`}>
                <h3 className="text-xl font-semibold font-heading text-blue-600 no-underline hover:no-underline hover:text-black cursor-pointer text-center">
                  {skill.title}
                </h3>
              </Link>
              <p className="mt-3 font-body  text-gray-600 text-center">
                {skill.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsGrid;
