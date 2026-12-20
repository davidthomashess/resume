import "./Portfolio.css";

import badgeSapC02 from "../../../img/PNG/SAP-C02.png";
import badgeSaaC03 from "../../../img/PNG/SAA-003.png";
import badgeCka from "../../../img/PNG/CKA.png";
import badgeTerraform from "../../../img/PNG/HCTA0-003.png";

const certifications = [
  {
    code: "SAP-C02",
    name: "AWS Certified Solutions Architect – Professional",
    image: badgeSapC02,
  },
  {
    code: "SAA-C03",
    name: "AWS Certified Solutions Architect – Associate",
    image: badgeSaaC03,
  },
  {
    code: "CKA",
    name: "Certified Kubernetes Administrator",
    image: badgeCka,
  },
  {
    code: "HCTA0-003",
    name: "HashiCorp Certified: Terraform Associate (003)",
    image: badgeTerraform,
  },
];

const Portfolio = () => {
  return (
    <div className="desktop-content-app">
      {certifications.map((certification) => (
        <div className="desktop-col" key={certification.code}>
          <img
            className="desktop-certification-badge"
            src={certification.image}
            alt={`${certification.name} badge`}
          />
          <h3 className="desktop-certification-name">{certification.name}</h3>
        </div>
      ))}
    </div>
  );
};

export default Portfolio;
