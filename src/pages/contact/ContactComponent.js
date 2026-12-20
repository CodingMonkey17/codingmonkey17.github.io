import React from "react";
import Header from "../../components/header/Header";
import TopButton from "../../components/topButton/TopButton";
import SocialMedia from "../../components/socialMedia/SocialMedia";
import Button from "../../components/button/Button";
import { Welcome, Commute, RobotHandoff } from "./ContactScenes";
import { greeting, contactPageData } from "../../portfolio";
import "./ContactComponent.css";

const { contactSection, engineering, ai } = contactPageData;

export default function Contact({ theme }) {
  return (
    <div className="background-page">
      <Header theme={theme} />
      <main>
        <div className="background-hero">
          <Welcome />
          <div>
            <h1>{contactSection.title}</h1>
            <p>
              {contactSection.welcome}
              <br />
              {contactSection.description}
            </p>
            <SocialMedia theme={theme} />
            <Button
              text="See My Resume"
              newTab
              href={greeting.resumeLink}
              theme={theme}
            />
          </div>
        </div>
        <div className="background-hero engineering">
          <Commute />
          <div>
            <blockquote>{engineering.title}</blockquote>
            <p>{engineering.subtitle}</p>
          </div>
        </div>
        <div className="background-hero">
          <RobotHandoff />
          <div>
            <blockquote>{ai.title}</blockquote>
            <p>{ai.subtitle}</p>
          </div>
        </div>
      </main>
      <TopButton theme={theme} />
    </div>
  );
}
