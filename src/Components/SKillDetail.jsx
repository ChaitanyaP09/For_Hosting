import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
// IMPORTANT: You need to import the skills array here as well
import { skills } from '../data';

const SkillDetail = () => {
  // 1. Get the current skill ID from the URL
  const { id } = useParams();
  const navigate = useNavigate();

  // 2. State to track the currently viewed skill index (allows internal switching)
  const [currentSkillIndex, setCurrentSkillIndex] = useState(parseInt(id, 10));

  // 3. Effect to update the state when the URL parameter changes
  useEffect(() => {
    // Ensure the ID from the URL is a valid number
    const newIndex = parseInt(id, 10);
    if (!isNaN(newIndex) && newIndex >= 0 && newIndex < skills.length) {
      setCurrentSkillIndex(newIndex);
      // Optional: Update the URL path to reflect the internal state change
      // Note: We use `replace` to avoid polluting the history stack too much.
      if (newIndex !== parseInt(id, 10)) {
         navigate(`/skill/${newIndex}`, { replace: true });
      }
    } else {
        // Handle invalid ID, e.g., redirect to home or an error page
        navigate('/'); 
    }
  }, [id, navigate]);

  // 4. Get the full details of the currently selected skill
  const currentSkill = skills[currentSkillIndex];

  // If data is somehow not found (should be handled by useEffect, but a safety check)
  if (!currentSkill) {
    return <div className="text-center py-20">Skill not found.</div>;
  }

  // Handler to switch the content when a sidebar link is clicked
  const handleSkillChange = (index) => {
    setCurrentSkillIndex(index);
    // Push the new ID into the URL to keep the browser history and URL in sync
    navigate(`/skill/${index}`, { replace: true });
  };

  return (
    <div className="font-sans container mx-auto max-w-6xl py-12 px-4">
      <div className="flex flex-col lg:flex-row">
        
        {/* === Left Sidebar - Navigation === */}
        <div className="w-full lg:w-1/4 pr-8 pt-4 lg:border-r border-gray-200 mb-8 lg:mb-0">
          <p className="text-lg font-bold text-red-700 mb-6">Areas of Practice</p>
          <nav className="space-y-1">
            {skills.map((skill, index) => (
              <button
                key={index}
                onClick={() => handleSkillChange(index)}
                className={`
                  block w-full text-left py-2 px-3 rounded-md text-sm transition-all duration-150 ease-in-out
                  ${currentSkillIndex === index
                      ? 'bg-red-50 font-semibold text-red-700 border-l-4 border-red-700' // Active styling
                      : 'text-gray-700 hover:bg-gray-100 hover:text-red-600' // Inactive styling
                  }
                `}
              >
                {skill.title}
              </button>
            ))}
          </nav>
        </div>

        {/* --- */}

        {/* === Right Content Area - Detailed Information === */}
        <div className="w-full lg:w-3/4 lg:pl-10 pt-4">
          <h1 className="text-3xl lg:text-4xl font-light text-gray-900 mb-6 border-b pb-2 tracking-wider">
            {currentSkill.title}
          </h1>

          <div className="flex items-center space-x-4 mb-6">
              <img
                src={currentSkill.icon}
                alt={currentSkill.title}
                className="w-12 h-12"
              />
              <span className="text-2xl font-bold text-gray-800">Full Description</span>
          </div>

          {/* ➡️ KEY CHANGE HERE: Using fullDescription and whitespace-pre-wrap */}
          <p className="text-gray-700 text-base leading-relaxed mb-4 whitespace-pre-wrap">
            {currentSkill.fullDescription || currentSkill.description}
          </p>

          {/* You would typically add more detailed, longer content here
              such as bullet points, sub-headings, or specific case studies. */}
          <div className="p-4 bg-gray-50 border-l-4 border-blue-600 mt-6">
            <h3 className="text-xl font-semibold text-blue-600 mb-2">Our Comprehensive Approach</h3>
            <p className="text-gray-600 text-sm">
                We believe in a holistic strategy, beginning with meticulous consultation and risk assessment, and culminating in decisive and professional representation, whether in or out of court.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SkillDetail;