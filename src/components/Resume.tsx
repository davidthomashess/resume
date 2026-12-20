import { ReactNode, useEffect, useState } from "react";
import "./Resume.css";

import Header from "./Desktop/Header/Header";
import Footer from "./Desktop/Footer/Footer";

import Skills from "./Desktop/Skills/Skills";
import Education from "./Desktop/Education/Education";
import Portfolio from "./Desktop/Portfolio/Portfolio";
import Job from "./Desktop/Job/Job";

import TabletSkills from "./Tablet/Skills/Skills";
import TabletEducation from "./Tablet/Education/Education";
import TabletPortfolio from "./Tablet/Portfolio/Portfolio";
import TabletJob from "./Tablet/Job/Job";

import MobileSkills from "./Mobile/Skills/Skills";
import MobileEducation from "./Mobile/Education/Education";
import MobilePortfolio from "./Mobile/Portfolio/Portfolio";
import MobileJob from "./Mobile/Job/Job";
import content from "./Resume.json";

const { headers } = content;
const { tablet, mobile } = content.window;

type SectionId = "skills" | "education" | "certifications" | "experience";

type AccordionSectionProps = {
  children: ReactNode;
  className: string;
  id: SectionId;
  isOpen: boolean;
  onToggle: (id: SectionId) => void;
  testId?: string;
  title: string;
};

const AccordionSection = ({
  children,
  className,
  id,
  isOpen,
  onToggle,
  testId,
  title,
}: AccordionSectionProps) => {
  const buttonId = `${id}-accordion-button`;
  const panelId = `${id}-accordion-panel`;

  return (
    <section className={className}>
      <h2 className="accordion-heading">
        <button
          id={buttonId}
          type="button"
          className="title"
          aria-controls={panelId}
          aria-expanded={isOpen}
          data-testid={testId}
          onClick={() => onToggle(id)}
        >
          <span className="title-label">{title}</span>
          <span className="title-icon" aria-hidden="true">
            {isOpen ? "−" : "+"}
          </span>
        </button>
      </h2>
      <div
        id={panelId}
        className={`content${isOpen ? " is-open" : ""}`}
        role="region"
        aria-hidden={!isOpen}
        aria-labelledby={buttonId}
      >
        <div className="content-inner">{children}</div>
      </div>
    </section>
  );
};

const Resume = () => {
  const [windowWidth, setWindowWidth] = useState(() => window.innerWidth);
  const [openSections, setOpenSections] = useState<Set<SectionId>>(
    () => new Set(),
  );

  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const toggleSection = (id: SectionId) => {
    setOpenSections((currentSections) => {
      const nextSections = new Set(currentSections);

      if (nextSections.has(id)) {
        nextSections.delete(id);
      } else {
        nextSections.add(id);
      }

      return nextSections;
    });
  };

  const isMobile = windowWidth < mobile;
  const isTablet = windowWidth < tablet && !isMobile;

  const SkillsComponent = isMobile
    ? MobileSkills
    : isTablet
      ? TabletSkills
      : Skills;
  const EducationComponent = isMobile
    ? MobileEducation
    : isTablet
      ? TabletEducation
      : Education;
  const PortfolioComponent = isMobile
    ? MobilePortfolio
    : isTablet
      ? TabletPortfolio
      : Portfolio;
  const JobComponent = isMobile ? MobileJob : isTablet ? TabletJob : Job;

  return (
    <div className="wrapper">
      <div className="accordion">
        <div className="topHalf">
          <header className="header">
            <Header />
          </header>
          <main className="contents">
            <AccordionSection
              id="skills"
              title={headers.skill}
              className="itemSkill"
              isOpen={openSections.has("skills")}
              onToggle={toggleSection}
            >
              <SkillsComponent />
            </AccordionSection>

            <AccordionSection
              id="education"
              title={headers.edu}
              className="itemEdu"
              isOpen={openSections.has("education")}
              onToggle={toggleSection}
              testId="toggle-edu-accord"
            >
              <EducationComponent />
            </AccordionSection>

            <AccordionSection
              id="certifications"
              title={headers.app}
              className="itemPort"
              isOpen={openSections.has("certifications")}
              onToggle={toggleSection}
            >
              <PortfolioComponent />
            </AccordionSection>

            <AccordionSection
              id="experience"
              title={headers.exp}
              className="itemJob"
              isOpen={openSections.has("experience")}
              onToggle={toggleSection}
              testId="toggle-job-accord"
            >
              <JobComponent />
            </AccordionSection>
          </main>
        </div>
        <footer className="footer">
          <Footer />
        </footer>
      </div>
    </div>
  );
};

export default Resume;
