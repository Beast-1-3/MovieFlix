import React from "react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import ContentWrapper from "../contentWrapper/ContentWrapper";

import "./style.scss";

const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };
  

const Footer = () => {

    return (
        <footer className="footer">
            <ContentWrapper>
                <ul className="menuItems">
                    <li className="menuItem" onClick={scrollToTop}>Return to Top</li>
                </ul>
                <div className="infoText">
                    MovieFlix is a comprehensive online platform dedicated to 
                    helping movie enthusiasts discover and explore the 
                    vast world of cinema. Our mission is to provide a 
                    seamless and engaging experience for users to search, 
                    browse, and find information about their favorite movies, 
                    as well as uncover new and exciting titles.
                </div>
                <div className="socialIcons">
                    <span className="icon" onClick={() => window.open('https://github.com/Beast-1-3', '_blank')}>
                        <FaGithub />
                    </span>
                    <span className="icon" onClick={() => window.open('https://www.linkedin.com/in/akarsh-singh-607207257/', '_blank')}>
                        <FaLinkedin />
                    </span>
                </div>
            </ContentWrapper>
        </footer>
    );
};

export default Footer;
