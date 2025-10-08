import React from "react";
import { useParams, Link } from "react-router-dom";
import { skills } from "../data"; // same array used above

const SkillDetail = () => {
  const { id } = useParams();
  const skill = skills[id];

  if (!skill) {
    return <p className="text-center py-20 text-xl">Skill not found!</p>;
  }

  return (
    <div className="max-w-4xl mx-auto py-20 px-6 ">
      <img
        src={skill.icon}
        alt={skill.title}
        className="w-20 h-20 mb-6 mx-auto"
      />
      <h1 className="text-4xl font-bold text-center mb-6 ">{skill.title}</h1>

      {/* Short description */}
      <p className="text-lg text-gray-700 mb-8 text-center">
        {skill.description}
      </p>

      {/* Placeholder for long summary */}
      <div className="text-gray-800 leading-relaxed text-justify ">
        <p>
          {/* 🟩 When you give me the long detailed content, we’ll replace this */}
          Detailed explanation about <strong>{skill.title}</strong> will appear
          here. This section can include multiple paragraphs, examples, and
          other in-depth insights.
        </p>
      </div>

      <div className="mt-10 text-center">
        <Link
          to="/"
          className="inline-block px-5 py-2 bg-blue-600 no-underline hover:no-underline text-white rounded-lg hover:bg-orange-400 transition"
        >
          ← Back to Practice Areas
        </Link>
      </div>
    </div>
  );
};

export default SkillDetail;
