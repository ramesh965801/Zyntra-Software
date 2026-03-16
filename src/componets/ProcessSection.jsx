import React, { useState } from "react";
import "./ProcessSection.css";

const processData = [
  {
    id: 1,
    title: "Discovery Workshop",
    desc: "Comprehensive analysis of client needs, business goals, and technical requirements.",
    details:
      "Our discovery phase involves stakeholder interviews, current system analysis, and business process mapping to identify pain points and opportunities.",
    activities: [
      "Stakeholder interviews",
      "Requirements analysis",
      "Process mapping"
    ],
    deliverables: [
      "Project scope document",
      "Technical requirements",
      "Initial project plan"
    ]
  },
  {
    id: 2,
    title: "Strategic Planning",
    desc: "Technology audit and roadmap development with clear milestones.",
    details:
      "We define architecture, select the best technology stack, and create a detailed roadmap for development.",
    activities: [
      "Technology audit",
      "Architecture planning",
      "Roadmap creation"
    ],
    deliverables: [
      "System architecture",
      "Tech stack decision",
      "Development roadmap"
    ]
  },
  {
    id: 3,
    title: "Prototyping",
    desc: "Interactive prototypes using Figma for early validation.",
    details:
      "Before development begins we create UI/UX prototypes to validate ideas and improve usability.",
    activities: [
      "UI/UX wireframes",
      "Interactive prototype",
      "User validation"
    ],
    deliverables: [
      "Figma prototype",
      "UX documentation",
      "Design system"
    ]
  },
  {
    id: 4,
    title: "Development Sprint",
    desc: "Agile development with continuous testing and deployment.",
    details:
      "We build scalable software with agile methodology, ensuring rapid development cycles.",
    activities: [
      "Backend development",
      "Frontend integration",
      "Testing"
    ],
    deliverables: [
      "Working software",
      "API documentation",
      "Deployment setup"
    ]
  }
];

const ProcessSection = () => {

  const [active, setActive] = useState(0);

  return (
    <section className="process" id="project">

      <div className="process-header">
        <h1>Our Process</h1>
        <p>A proven methodology that delivers consistent results</p>
      </div>

      <div className="process-container">

        {/* LEFT SIDE TABS */}

        <div className="process-tabs">

          {processData.map((item, index) => (

            <div
              key={item.id}
              className={`process-tab ${active === index ? "active" : ""}`}
              onClick={() => setActive(index)}
            >

              <div className="step-number">
                {index + 1}
              </div>

              <div className="tab-content">
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>

            </div>

          ))}

        </div>

        {/* RIGHT CONTENT */}

        <div className="process-content">

          <div className="process-title">
            <div className="icon">🚀</div>
            <h2>{processData[active].title}</h2>
          </div>

          <p className="process-desc">
            {processData[active].details}
          </p>

          <div className="process-boxes">

            <div className="box">
              <h4>Key Activities</h4>

              <ul>
                {processData[active].activities.map((a, i) => (
                  <li key={i}>{a}</li>
                ))}
              </ul>

            </div>

            <div className="box">
              <h4>Deliverables</h4>

              <ul>
                {processData[active].deliverables.map((d, i) => (
                  <li key={i}>{d}</li>
                ))}
              </ul>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
};

export default ProcessSection;