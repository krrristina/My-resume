import '../components/Experience.css';
import { FaBriefcase, FaCalendarAlt, FaTasks } from 'react-icons/fa';

function ExperiencePage() {
  const experiences = [
    {
      id: 1,
      company: 'АО НИИ «Полюс» им. М.Ф. Стельмаха',
      period: 'Июль 2025 – настоящее время',
      position: 'Инженер',
      icon: <FaBriefcase />,
      responsibilities: [
        'Участие в разработке технологических процессов изготовления оптических элементов, узлов и приборов',
        'Составление и корректировка технологической документации (маршрутные карты, инструкции, спецификации)',
        'Анализ чертежей и конструкторской документации, подготовка технических требований к производству',
        'Контроль соблюдения технологических режимов на производственных участках',
        'Сопровождение внедрения новых технологий, материалов и оборудования',
        'Проведение экспериментальных работ и технологических испытаний',
        'Взаимодействие с конструкторами, мастерами производства и лабораториями',
        'Контроль качества выпускаемых деталей на отдельных этапах',
        'Ведение отчетности по результатам испытаний, измерений и производственных работ'
      ]
    },
    {
      id: 2,
      company: 'ФГБОУ ВО «МИРЭА – Российский технологический университет»',
      period: 'Сентябрь 2024 – Июнь 2025',
      position: 'Делопроизводитель (помощник руководителя)',
      icon: <FaBriefcase />,
      responsibilities: [
        'Делопроизводство: регистрация, учет, составление и архивирование документов',
        'Работа в системе электронного документооборота 1С: Предприятие',
        'Подготовка писем, приказов; контроль сроков исполнения',
        'Координация взаимодействия между подразделениями, организация согласования документов',
        'Прием и распределение корреспонденции',
        'Организационная поддержка руководителя: планирование встреч, протоколирование совещаний',
        'Подготовка отчетов и справок, обеспечение конфиденциальности информации'
      ]
    }
  ];

  return (
    <div className="experience-page" style={{ paddingTop: '100px', minHeight: '100vh' }}>
      <div className="container">
        <h1 className="section-title">Опыт работы</h1>
        
        <div className="timeline">
          {experiences.map((exp) => (
            <div key={exp.id} className="timeline-item">
              <div className="timeline-content">
                <div className="timeline-header">
                  <div className="company-icon">{exp.icon}</div>
                  <div className="company-info">
                    <h3 className="company-name">{exp.company}</h3>
                    <div className="position-period">
                      <span className="position">{exp.position}</span>
                      <span className="period">
                        <FaCalendarAlt /> {exp.period}
                      </span>
                    </div>
                  </div>
                </div>
                
                <div className="responsibilities">
                  <h4 className="responsibilities-title">
                    <FaTasks /> Основные обязанности:
                  </h4>
                  <ul className="responsibilities-list">
                    {exp.responsibilities.map((item, idx) => (
                      <li key={idx} className="responsibility-item">
                        <span className="bullet"></span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default ExperiencePage;