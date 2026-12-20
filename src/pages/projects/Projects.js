import React, { useEffect } from "react";
import Header from "../../components/header/Header";
import TopButton from "../../components/topButton/TopButton";
import { projectsHeader, projectSections } from "../../portfolio";
import "./Projects.css";
import ProjectsImg from "./ProjectsImg";

export default function Projects({ theme, location }) {
  useEffect(() => {
    if (location.hash === "#publications") {
      document.getElementById("publications").scrollIntoView();
    }
  }, [location.hash]);

  return (
    <div className="background-page">
      <Header theme={theme} />
      <main>
        <div className="background-hero">
          <ProjectsImg />
          <div>
            <h1>{projectsHeader.title}</h1>
            <blockquote>“{projectsHeader.quote}”</blockquote>
            <p>{projectsHeader.description}</p>
          </div>
        </div>
        {projectSections.map(({ id, title, items }) => (
          <section className="project-section" key={id} id={id}>
            <h2>{title}</h2>
            {items.map(({ name, points, url }) => (
              <article key={name}>
                <div>
                  <h3>{name}</h3>
                  <ul>
                    {points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </div>
                {url && (
                  <a href={url} target="_blank" rel="noopener noreferrer">
                    Read paper ↗
                  </a>
                )}
              </article>
            ))}
          </section>
        ))}
      </main>
      <TopButton theme={theme} />
    </div>
  );
}
