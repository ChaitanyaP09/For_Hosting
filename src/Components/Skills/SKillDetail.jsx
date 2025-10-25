import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { skills } from '../../data';

const SkillDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [currentSkillIndex, setCurrentSkillIndex] = useState(parseInt(id, 10));

  useEffect(() => {
    const newIndex = parseInt(id, 10);
    if (!isNaN(newIndex) && newIndex >= 0 && newIndex < skills.length) {
      setCurrentSkillIndex(newIndex);
      if (newIndex !== parseInt(id, 10)) {
        navigate(`/skill/${newIndex}`, { replace: true });
      }
    } else {
      navigate('/');
    }
  }, [id, navigate]);

  // 👇 Scroll to top whenever the skill changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [id]);

  const currentSkill = skills[currentSkillIndex];
  if (!currentSkill) {
    return <div className="text-center py-20">Skill not found.</div>;
  }

  const handleSkillChange = (index) => {
    setCurrentSkillIndex(index);
    navigate(`/skill/${index}`, { replace: true });
  };

  return (
    <div className="font-heading container mx-auto max-w-6xl py-12 px-4">
      <div className="flex flex-col lg:flex-row">
        <div className="w-full lg:w-1/4 pr-8 pt-4 lg:border-r border-gray-200 mb-8 lg:mb-0">
          <p className="text-lg font-bold font-heading text-red-700 mb-6">Areas of Practice</p>
          <nav className="space-y-1">
            {skills.map((skill, index) => (
              <button
                key={index}
                onClick={() => handleSkillChange(index)}
                className={`
                  block w-full text-left py-2 px-3 font-heading rounded-md text-sm transition-all duration-150 ease-in-out
                  ${currentSkillIndex === index
                      ? 'bg-red-50 font-semibold text-red-700 border-l-4 font-body  border-red-700'
                      : 'text-gray-700 hover:bg-gray-100 font-body  hover:text-red-600'}
                `}
              >
                {skill.title}
              </button>
            ))}
          </nav>
        </div>

        <div className="w-full lg:w-3/4 lg:pl-10 pt-4">
          <h1 className="text-3xl lg:text-4xl font-heading font-light text-gray-900 mb-6 border-b pb-2 tracking-wider">
            {currentSkill.title}
          </h1>

          <div className="flex items-center space-x-4 mb-6">
            <img
              src={currentSkill.icon}
              alt={currentSkill.title}
              className="w-12 h-12"
            />
            <span className="text-2xl font-bold font-heading text-gray-800">Full Description</span>
          </div>

          <p className="text-gray-700 text-base leading-relaxed mb-4 whitespace-pre-wrap">
            {currentSkill.fullDescription || currentSkill.description}
          </p>

          
        </div>
      </div>
    </div>
  );
};

export default SkillDetail;
