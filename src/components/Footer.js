import './Footer.css';
import { 
  FaHeart, 
  FaGithub, 
  FaLinkedin, 
  FaTelegram,
  FaArrowUp,
  FaWhatsapp
} from 'react-icons/fa';
import { Link } from 'react-router-dom';

function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-main">
            <div className="footer-info">
              <div className="footer-logo">
                <span className="logo-text">Kристина Сорокина</span>
              </div>
              <p className="footer-description">
                Инженер в области лазерных технологий и оптических систем
              </p>
              <div className="footer-social">
                <button className="social-link" aria-label="GitHub">
                  <FaGithub />
                </button>
                <button className="social-link" aria-label="Whatsapp">
                  <FaWhatsapp/>
                </button>
                <button className="social-link" aria-label="Telegram">
                  <FaTelegram />
                </button>
              </div>
            </div>

          
          </div>

          <div className="footer-bottom">
            <div className="copyright">
              © {new Date().getFullYear()} Сорокина Кристина Сергеевна
              <span className="made-with">
                Сделано с <FaHeart className="heart-icon" />
              </span>
            </div>
            <button className="scroll-top" onClick={scrollToTop} aria-label="Наверх">
              <FaArrowUp />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;