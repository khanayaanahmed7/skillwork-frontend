// frontend/src/components/SkillSelector.js

import React, { useState } from 'react';
// YEH WOH BADLAV HAI JISSE ERROR THEEK HOGA: Sahi file path se import karein
import { skillsByCategory } from '../skillData'; 
import './Components.css';

const SkillSelector = ({ selectedSkills, setSelectedSkills }) => {
    const [activeCategory, setActiveCategory] = useState(skillsByCategory[0]);

    const handleSkillClick = (skill) => {
        if (selectedSkills.includes(skill)) {
            setSelectedSkills(selectedSkills.filter(s => s !== skill));
        } else {
            if (selectedSkills.length < 15) {
                setSelectedSkills([...selectedSkills, skill]);
            } else {
                alert("You can select a maximum of 15 skills.");
            }
        }
    };

    return (
        <div className="skill-selector-container">
            <div className="skill-categories">
                {skillsByCategory.map(cat => (
                    <button
                        key={cat.category}
                        type="button"
                        className={`category-btn ${activeCategory.category === cat.category ? 'active' : ''}`}
                        onClick={() => setActiveCategory(cat)}
                    >
                        {cat.category}
                    </button>
                ))}
            </div>
            <div className="skill-list">
                {activeCategory.skills.map(skill => (
                    <button
                        key={skill}
                        type="button"
                        className={`skill-chip ${selectedSkills.includes(skill) ? 'selected' : ''}`}
                        onClick={() => handleSkillClick(skill)}
                    >
                        {skill}
                    </button>
                ))}
            </div>
            <div className="selected-skills-preview">
                <h5>Selected Skills ({selectedSkills.length}/15)</h5>
                <div className="selected-skills-container">
                    {selectedSkills.map(skill => (
                        <div key={skill} className="selected-skill-item">
                            {skill}
                            <button type="button" onClick={() => handleSkillClick(skill)}>×</button>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default SkillSelector;