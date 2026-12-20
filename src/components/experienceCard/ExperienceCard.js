import React from "react";
import "./ExperienceCard.css";

export default function ExperienceCard({ experience }) {
  const {
    logo_path,
    title,
    company,
    company_url,
    duration,
    location,
    description,
  } = experience;
  return (
    <article className="experience-entry">
      <img src={require(`../../assets/images/${logo_path}`)} alt="" />
      <div className="experience-card">
        <div className="role-heading">
          <div>
            <h3>{title}</h3>
            <a href={company_url} target="_blank" rel="noopener noreferrer">
              {company}
            </a>
          </div>
          <div className="role-location">
            {duration && <div>{duration}</div>}
            {location}
          </div>
        </div>
        <ul>
          {description.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
      </div>
    </article>
  );
}
