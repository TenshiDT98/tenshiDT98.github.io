'use client'
import React, { useState } from 'react'
import './experienceTemplate.css'
type ExperienceProps = {
    job: string;
    description: string;
}
const ExperienceTemplate = ({job,description}: ExperienceProps) => {
    const [visible, setVisible ] = useState(false)
    return (
        <div className={`content ${visible ? "expanded" : ""}`}>
            <h2 id="exptitle">{job}</h2>
                <button onClick={() => setVisible(!visible)}>
                    {visible ? "Read Less" : "Read More"}
                </button>
                <p className={`moreinfo ${visible ? "show" : ""}`}>{description}</p>
        </div>
);
};
export default ExperienceTemplate;
