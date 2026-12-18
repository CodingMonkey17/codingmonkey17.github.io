import React from "react";
import "./Skills.css";
import { Forecast, City, Workflow } from "./Figures";

const sections = [
  [
    "AI Modelling",
    Forecast,
    [
      [
        "Modelling experience",
        "Built models ranging from simple classifiers to neural networks.",
        "Worked with supervised, unsupervised and reinforcement learning, with a focus on time series and language models.",
      ],
      [
        "Time series",
        "Built forecasting models for financial time series.",
        "Predicted traffic flows across city districts.",
        "Forecast air pollution across Dutch cities using models ranging from multilayer perceptrons to physics-informed graph neural networks.",
      ],
      [
        "Language models",
        "Fine-tuned large language models for natural language understanding.",
        "Optimised language models for devices with limited memory.",
      ],
    ],
  ],
  [
    "Real-World AI Applications",
    City,
    [
      [
        "Urban planning",
        "Forecast air pollution peaks to help cities plan public health alerts.",
        "Modelled traffic demand to inform transport and energy planning.",
      ],
      [
        "Education",
        "Designed a banking chatbot to teach personal finance.",
        "Working as a teaching assistant reinforced my belief that educators should teach students to check for bias from their first AI model.",
      ],
      [
        "Accessibility",
        "Quantised models to run on phones and tablets while maintaining comparable performance.",
        "On-device processing can save energy and support personalisation without a remote server.",
      ],
    ],
  ],
  [
    "AI Integration in Organisations",
    Workflow,
    [
      [
        "AI with enterprise architecture",
        "Mapped how organisations integrate artificial intelligence into existing systems and workflows.",
        "Identified changes to team responsibilities and points where employees need to review decisions.",
      ],
      [
        "AI readiness assessment",
        "Investigated real organisations and interviewed staff to identify barriers to adoption.",
        "Used those findings to design readiness checks for data, systems and skills before implementation.",
      ],
    ],
  ],
];

export default function Skills() {
  return (
    <section className="expertise" id="skills">
      <h2>What I Do</h2>
      {sections.map(([title, Figure, items]) => (
        <article key={title}>
          <div className="illustration">
            <Figure />
          </div>
          <div>
            <h3>{title}</h3>
            {items.map(([label, ...points]) => (
              <div key={label}>
                <h4>{label}</h4>
                <ul>
                  {points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </article>
      ))}
    </section>
  );
}
