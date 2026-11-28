import "./FooterComponent.css";
import React from "react";
import { Link } from "react-router-dom";
import { FaFacebook, FaInstagram } from "react-icons/fa"; // Import icons

const FooterComponent = () => {
  return (
    <div className="FooterContainer">
      <ul className="footerele">
        <Link className="elements" to="/about">
          About
        </Link>
        <li className="elements">Contact US</li>
        <Link className="elements" to="/legal">
          Terms Of Service
        </Link>

        {/* Social Media Icons */}
        <li className="elements social-icons">
          <a
            href="https://www.facebook.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaFacebook size={20} />
          </a>
          <a
            href="https://www.instagram.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaInstagram size={20} />
          </a>
        </li>

        <li className="elements">Copyright @ Fancasa.com</li>
      </ul>
    </div>
  );
};

export default FooterComponent;
