import "./Job.css";

import logoAFS from "../../../img/SVG/accenture.svg";
import logoMobomo from "../../../img/SVG/mobomo.svg";
import logoMitre from "../../../img/PNG/mitre_logo.png";

const Job = () => {
  return (
    <div className="tablet-work-body">
      <div className="tablet-work-card">
        <div className="tablet-logos">
          <img
            src={logoMitre}
            alt="MITRE logo"
            width="160px" 
            height="160px"
          />
        </div>
        <div className="tablet-work-title">
          <b>MITRE</b>
          <br />
          <b>San Antonio, TX - <i>Current</i></b>
        </div>
        <div className="tablet-justify-text">
          <p className="tablet-work-text role">Senior Cloud &amp; Data Engineer</p>
          <ul className="tablet-ul-nobuff">
            <li className="tablet-work-text">Delivered distributed query solution.</li>
            <li className="tablet-work-text">Provided frontend solution for Kubernetes management.</li>
            <li className="tablet-work-text">Built, optimized, and integrated Docker images into automated CI/CD pipelines.</li>
          </ul>
        </div>
      </div>
      <div className="tablet-work-card">
        <div className="tablet-logos">
          <img
            src={logoMobomo}
            alt="Mobomo logo"
            width="160px"
            height="160px"
          />
        </div>
        <div className="tablet-work-title">
          <b>Mobomo, LLC</b>
          <br />
          <b>Gaithersburg, MD - <i>2024</i></b>
        </div>
        <div className="tablet-justify-text">
          <p className="tablet-work-text role">Full Stack Developer</p>
          <ul className="tablet-ul-nobuff">
            <li className="tablet-work-text">Voice application development for Alexa.</li>
            <li className="tablet-work-text">Combine custom PHP, React and NodeJS applications within AWS services.</li>
          </ul>
        </div>
      </div>
      <div className="tablet-work-card">
        <div className="tablet-logos">
          <img
            src={logoAFS}
            alt="Accenture Federal Services logo"
            width="160px"
            height="160px"
          />
        </div>
        <div className="tablet-work-title">
          <b>Accenture Federal Services</b>
          <br />
          <b>San Antonio, TX - <i>2023</i></b>
        </div>
        <div className="tablet-justify-text">
          <p className="tablet-work-text role">React Automation Engineer</p>
          <ul className="tablet-ul-nobuff">
            <li className="tablet-work-text">Write Cypress automation test scripts to speed up QA.</li>
            <li className="tablet-work-text">Run test scripts to assert deployments.</li>
            <li className="tablet-work-text">Write minor fixes to application in React.</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Job;
