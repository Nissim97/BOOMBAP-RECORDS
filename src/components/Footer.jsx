import React, { useState } from "react";

const Footer = () => {
  const [openSection, setOpenSection] = useState(null);

  const toggleSection = (index) => {
    setOpenSection(openSection === index ? null : index);
  };

  const accordionData = [
    {
      title: "About Us",
      content: "We are committed to providing high-quality products and an unforgettable shopping experience for music lovers worldwide.",
    },
    {
      title: "FAQ",
      content: "Find answers to common questions about our products, shipping, returns, and more.",
    },
    {
      title: "Support",
      content: "Need help? Our customer support team is here for you via email or chat.",
    },
    {
      title: "Terms Of Service",
      content: "By using our services, you agree to abide by our terms and conditions outlined here.",
    },
    {
      title: "Refund Policy",
      content: "We offer a 14-day refund policy for unused and unopened items. Conditions apply.",
    },
    {
      title: "Shipping Policy",
      content: "We ship globally with tracked delivery. See our full shipping policy for details.",
    },
    {
      title: "Privacy Policy",
      content: "We respect your privacy. Read how we protect your data and information.",
    },
  ];

  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-left">
          <ul className="footer-info">
            {accordionData.map((section, index) => (
              <li
                key={index}
                className={`info-item ${openSection === index ? "open" : ""}`}
                onClick={() => toggleSection(index)}
              >
                <span className="accordion-title">
                  {section.title}
                </span>
                <i className={`bi ${openSection === index ? "bi-chevron-up" : "bi-chevron-down"} arrow-icon`}></i>
                {openSection === index && (
                  <div className="accordion-content">
                    <p>{section.content}</p>
                  </div>
                )}
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-right">
          <h3>Follow Us</h3>
          <div className="social-icons">
            <i className="bi bi-instagram"></i>
            <i className="bi bi-twitter-x"></i>
            <i className="bi bi-facebook"></i>
            <i className="bi bi-youtube"></i>
          </div>
        </div>
      </div>

      <hr className="footer-divider" />
      <p className="footer-bottom-text">
        © 2025 BOOMBAP RECORDS, Inc. All Rights Reserved
      </p>
    </footer>
  );
};

export default Footer;
