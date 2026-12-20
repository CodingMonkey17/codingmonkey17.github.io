import React from "react";
import Header from "../../components/header/Header";
import TopButton from "../../components/topButton/TopButton";
import ExperienceCard from "../../components/experienceCard/ExperienceCard";
import { experience } from "../../portfolio";
import ExperienceImg from "./ExperienceImg";

export default function Experience({ theme }) {
  return (
    <div className="background-page">
      <Header theme={theme} />
      <main>
        <div className="background-hero">
          <ExperienceImg />
          <div>
            <h1>{experience.title}</h1>
            <p className="background-subtitle">{experience.subtitle}</p>
            <blockquote>“{experience.quote}”</blockquote>
            <p>{experience.description}</p>
          </div>
        </div>
        {experience.sections.map(({ title, experiences }) => (
          <section className="experience-section" key={title}>
            <h2>{title}</h2>
            {experiences.map((job) => (
              <ExperienceCard key={job.company} experience={job} />
            ))}
          </section>
        ))}
      </main>
      <TopButton theme={theme} />
    </div>
  );
}
