import '../components/Education.css';
import { FaUniversity, FaGraduationCap, FaCalendar, FaBook, FaCertificate } from 'react-icons/fa';

function EducationPage() {
  const educationItems = [
    {
      id: 1,
      degree: 'Магистратура',
      specialty: '09.04.02 «Индустриальное программирование»',
      period: '2025 – настоящее время',
      status: 'Обучается',
      icon: <FaGraduationCap />,
      details: [
        'Факультет: Институт перспективных технологий и индустриального программирования',
        'Форма обучения: Очная',
        'Учебное заведение: ФГБОУ ВО «МИРЭА – Российский технологический университет»'
      ]
    },
    {
      id: 2,
      degree: 'Бакалавриат',
      specialty: '12.03.05 «Лазерная техника и лазерные технологии»',
      period: '2021 – 2025',
      status: 'Завершено',
      icon: <FaUniversity />,
      details: [
        'Факультет: Институт перспективных технологий и индустриального программирования',
        'Форма обучения: Очная',
        'Квалификация: Бакалавр',
        'Учебное заведение: ФГБОУ ВО «МИРЭА – Российский технологический университет»'
      ]
    }
  ];

  const courses = [
    {
      id: 1,
      title: 'Менеджмент',
      institution: 'ФГБОУ ВО «МИРЭА – Российский технологический университет»',
      year: '2025',
      icon: <FaCertificate />,
      type: 'Диплом о профессиональной переподготовке'
    },
    {
      id: 2,
      title: 'Внедрение и поддержка информационных систем на базе 1С: Предприятие',
      institution: 'ФГБОУ ВО «МИРЭА – Российский технологический университет»',
      year: '2025',
      icon: <FaCertificate />,
      type: 'Диплом о профессиональной переподготовке'
    }
  ];

  return (
    <div className="education-page" style={{ paddingTop: '100px', minHeight: '100vh' }}>
      <div className="container">
        <h1 className="section-title">Образование</h1>
        
        <div className="education-grid">
          {educationItems.map((item) => (
            <div key={item.id} className="education-card">
              <div className="education-icon">{item.icon}</div>
              
              <div className="education-content">
                <div className="degree-info">
                  <h3 className="degree">{item.degree}</h3>
                  <span className={`status ${item.status === 'Завершено' ? 'completed' : 'in-progress'}`}>
                    {item.status}
                  </span>
                </div>
                
                <p className="specialty">{item.specialty}</p>
                
                <div className="period">
                  <FaCalendar /> {item.period}
                </div>
                
                <div className="details">
                  {item.details.map((detail, idx) => (
                    <div key={idx} className="detail-item">
                      <span className="bullet"></span>
                      {detail}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="courses-section">
          <div className="courses-header">
            <FaBook className="courses-icon" />
            <h3>Курсы и тренинги</h3>
          </div>
          
          <div className="courses-grid">
            {courses.map((course) => (
              <div key={course.id} className="course-card">
                <div className="course-icon">{course.icon}</div>
                <div className="course-content">
                  <h4 className="course-title">{course.title}</h4>
                  <p className="course-type">{course.type}</p>
                  <p className="course-institution">{course.institution}</p>
                  <div className="course-year">{course.year} год</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default EducationPage;