import React from "react";
import Header from "../../components/header/Header";
import TopButton from "../../components/topButton/TopButton";
import Educations from "../../containers/education/Educations";
import Certifications from "../../containers/certifications/Certifications";
import EducationImg from "./EducationImg";
import { certifications } from "../../portfolio";
import "./EducationComponent.css";

export default function Education({ theme }) {
  return (
    <div className="background-page">
      <Header theme={theme} />
      <main>
        <div className="background-hero">
          <EducationImg />
          <div>
            <h1>Education</h1>
            <p className="background-subtitle">BSc in AI · MSc in CS (AI)</p>
            <blockquote>
              Shaped by Hong Kong’s relentless ambition, expanding my horizons
              in the Netherlands.
            </blockquote>
          </div>
        </div>
        <Educations theme={theme} />
        {certifications.certifications.length > 0 && (
          <Certifications theme={theme} />
        )}
      </main>
      <TopButton theme={theme} />
    </div>
  );
}
