import { useState } from "react";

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
  const [selectedCode, setSelectedCode] = useState();
  const selectedCertification = certifications.find(
    (certification) => certification.code === selectedCode,
  );

  return (
    <div className="mobile-content-apps">
      <div className="appsInnerContentButtons-mobile">
        {certifications.map((certification) => (
          <div className="appsButtons-rows-mobile" key={certification.code}>
            <div className="appsPadding-mobile">
              <div
                className={`${
                  selectedCode === certification.code
                    ? "active-tab-color-mobile"
                    : "inactive-tab-color-mobile"
                } appsButton-mobile`}
                onClick={() => setSelectedCode(certification.code)}
              >
                {certification.code}
              </div>
            </div>
          </div>
        ))}
        {selectedCertification && (
          <div className="appsMobile-beCenter">
            <div className="appsMobile-col">
              <img
                className="mobile-certification-badge"
                src={selectedCertification.image}
                alt={`${selectedCertification.name} badge`}
              />
              <h3 className="mobile-certification-name">
                {selectedCertification.name}
              </h3>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Portfolio;
