import { FiGithub, FiLinkedin, FiMail, FiHeart } from 'react-icons/fi';
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    {
      name: 'GitHub',
      icon: <FiGithub />,
      url: 'https://github.com/yourusername',
      label: 'Visit GitHub profile'
    },
    {
      name: 'LinkedIn',
      icon: <FiLinkedin />,
      url: 'https://linkedin.com/in/yourusername',
      label: 'Visit LinkedIn profile'
    },
    {
      name: 'Email',
      icon: <FiMail />,
      url: 'mailto:your.email@example.com',
      label: 'Send an email'
    }
  ];

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-social">
            {socialLinks.map(link => (
              <a
                key={link.name}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={link.label}
                className="social-link"
              >
                {link.icon}
              </a>
            ))}
          </div>

          <div className="footer-text">
            <p>
              Made with <FiHeart className="heart-icon" /> by Your Name
            </p>
            <p className="copyright">
              &copy; {currentYear} All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
