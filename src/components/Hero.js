import './Hero.css';
import { FaPaperPlane } from 'react-icons/fa';
import { Link } from 'react-router-dom';

function Hero() {
  return (
    <section className="hero">
      <div className="container">
        <div className="hero-content">
          <div className="hero-text">
            <div className="badge">Инженер</div>
            <h1 className="hero-title">
              Сорокина
              <span className="gradient-text"> Кристина</span>
              <br />
              Сергеевна
            </h1>
            <p className="hero-subtitle">
              Специалист по лазерным технологиям и оптическим системам
            </p>
            <p className="hero-description">
              Разработка технологических процессов, оптимизация производства, 
              внедрение инновационных решений в области лазерной техники
            </p>
            <div className="hero-buttons">
              <Link to="/contacts" className="btn btn-primary">
                <FaPaperPlane /> Связаться
              </Link>
              <Link to="/portfolio" className="btn btn-secondary">
                Посмотреть портфолио
              </Link>
            </div>
          </div>
          
          <div className="hero-memoji">
            <img 
              src="/images/memoji.png" 
              alt="Memoji Кристины"
              className="memoji-image"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;