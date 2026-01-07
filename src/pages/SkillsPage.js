import '../components/Skills.css';
import { 
  FaFileAlt, 
  FaMicrosoft, 
  FaPalette, 
  FaDatabase,
  FaCogs,
  FaChartLine,
  FaCode,
  FaUsers,
  FaBrain,
  FaTools,
  FaLayerGroup
} from 'react-icons/fa';

function SkillsPage() {
  const technicalSkills = [
    { name: 'Microsoft Word', icon: <FaFileAlt />, category: 'Офисные' },
    { name: 'Microsoft Excel', icon: <FaMicrosoft />, category: 'Офисные' },
    { name: 'Microsoft PowerPoint', icon: <FaMicrosoft />, category: 'Офисные' },
    { name: 'Adobe Photoshop', icon: <FaPalette />, category: 'Дизайн' },
    { name: 'Adobe Illustrator', icon: <FaPalette />, category: 'Дизайн' },
    { name: '1С: Предприятие', icon: <FaDatabase />, category: 'Специализированные' },
    { name: 'КОМПАС-3D', icon: <FaCogs />, category: 'САПР' },
    { name: 'Scilab', icon: <FaChartLine />, category: 'Инженерные' },
    { name: 'ZEMAX', icon: <FaCode />, category: 'Оптические' }
  ];

  const softSkills = [
    { name: 'Ответственность', icon: <FaBrain /> },
    { name: 'Внимательность к деталям', icon: <FaBrain /> },
    { name: 'Усидчивость', icon: <FaBrain /> },
    { name: 'Высокая работоспособность', icon: <FaBrain /> },
    { name: 'Стрессоустойчивость', icon: <FaBrain /> },
    { name: 'Коммуникабельность', icon: <FaUsers /> },
    { name: 'Работа в команде', icon: <FaUsers /> },
    { name: 'Быстрая обучаемость', icon: <FaBrain /> },
  ];

  const basicSkills = [
    { name: 'Работа с документами', icon: <FaFileAlt /> },
    { name: 'Деловая переписка', icon: <FaLayerGroup /> },
    { name: 'Делопроизводство', icon: <FaTools /> },
  ];

  return (
    <div className="skills-page" style={{ paddingTop: '100px', minHeight: '100vh' }}>
      <div className="container">
        <h1 className="section-title">Навыки и компетенции</h1>
        
        <div className="skills-layout">
          <div className="skills-main">
            <div className="skills-section">
              <h2 className="skills-section-title">
                <FaCogs /> Технические навыки
              </h2>
              <div className="technical-skills-grid">
                {technicalSkills.map((skill) => (
                  <div key={skill.name} className="technical-skill-card">
                    <div className="technical-skill-icon">
                      {skill.icon}
                    </div>
                    <div className="technical-skill-info">
                      <h3>{skill.name}</h3>
                      <span className="skill-category">{skill.category}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="personal-section">
              <div className="personal-content">
                <div className="soft-skills-section">
                  <h2 className="skills-section-title">
                    <FaUsers /> Личные качества
                  </h2>
                  <div className="soft-skills-grid">
                    {softSkills.map((skill) => (
                      <div key={skill.name} className="soft-skill-tag">
                        <span className="soft-skill-icon">{skill.icon}</span>
                        {skill.name}
                      </div>
                    ))}
                  </div>
                </div>
                
                <div className="basic-skills-section">
                  <h2 className="skills-section-title">
                    <FaTools /> Базовые навыки
                  </h2>
                  <div className="basic-skills-list">
                    {basicSkills.map((skill) => (
                      <div key={skill.name} className="basic-skill-item">
                        <div className="basic-skill-icon">{skill.icon}</div>
                        <span>{skill.name}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              
              <div className="memoji-container">
                <img 
                  src="/images/memoji2.png" 
                  alt="Memoji Кристины"
                  className="skills-memoji"
                />
                <div className="memoji-caption">
                  <h3>Всегда готова к новым вызовам!</h3>
                  <p>Стремлюсь к постоянному развитию и освоению новых технологий</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SkillsPage;