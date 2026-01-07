import '../components/About.css';
import { FaCalendarAlt, FaFlag, FaGraduationCap, FaVenus, FaHeart } from 'react-icons/fa';

function AboutPage() {
  return (
    <div className="about-page" style={{ paddingTop: '100px', minHeight: '100vh' }}>
      <div className="container">
        <h1 className="section-title">Обо мне</h1>
        
        <div className="about-content">
          <div className="about-left">
            <div className="avatar-container">
              <div className="avatar-image">
                <img
                  src="images/cat.jpg" 
                  alt="Кристина Сорокина"
                  onError={(e) => {
                    // если фото не загрузится, покажем заглушку
                    e.target.onerror = null;
                    e.target.style.display = 'none';
                    const placeholder = document.createElement('div');
                    placeholder.className = 'avatar-fallback';
                    placeholder.textContent = 'КС';
                    e.target.parentNode.appendChild(placeholder);
                  }}
                />
              </div>
              <div className="avatar-info">
                <h3>Сорокина Кристина Сергеевна</h3>
                <p className="position">Инженер</p>
              </div>
            </div>
            
            <div className="about-text">
              <p>
                Стремлюсь совершенствовать имеющиеся знания и навыки, приобретать новый опыт, осваивать современные 
                технологии и методы работы.
              </p>
              <p>
                Готова вносить вклад в эффективность производственных процессов, 
                быстро обучаюсь и адаптируюсь к новым задачам. Работаю как самостоятельно, 
                так и в команде.
              </p>
            </div>
          </div>
          
          <div className="about-right">
            <h3 className="personal-title">Личные данные</h3>
            <div className="personal-data-grid">
              <div className="data-item">
                <div className="data-icon">
                  <FaFlag size={18} />
                </div>
                <div className="data-content">
                  <span className="data-label">Гражданство</span>
                  <span className="data-value">РФ</span>
                </div>
              </div>
              
              <div className="data-item">
                <div className="data-icon">
                  <FaGraduationCap size={18} />
                </div>
                <div className="data-content">
                  <span className="data-label">Образование</span>
                  <span className="data-value">Высшее (Бакалавриат), магистратура</span>
                </div>
              </div>
              
              <div className="data-item">
                <div className="data-icon">
                  <FaCalendarAlt size={18} />
                </div>
                <div className="data-content">
                  <span className="data-label">Дата рождения</span>
                  <span className="data-value">27.10.2003</span>
                </div>
              </div>
              
              <div className="data-item">
                <div className="data-icon">
                  <FaVenus size={18} />
                </div>
                <div className="data-content">
                  <span className="data-label">Пол</span>
                  <span className="data-value">Женский</span>
                </div>
              </div>
              
              <div className="data-item">
                <div className="data-icon">
                  <FaHeart size={18} />
                </div>
                <div className="data-content">
                  <span className="data-label">Семейное положение</span>
                  <span className="data-value">Не замужем</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AboutPage;