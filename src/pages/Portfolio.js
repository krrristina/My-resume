import '../components/Portfolio.css';
import { 
  FaFolderOpen, 
  FaFilePdf, 
  FaCertificate,
  FaImage,
  FaCode,
  FaDownload
} from 'react-icons/fa';

function Portfolio() {
  const emptyProjects = [
    { id: 1, title: 'Проект 1', type: 'project', description: 'Здесь будет описание проекта', icon: <FaCode /> },
    { id: 2, title: 'Проект 2', type: 'project', description: 'Здесь будет описание проекта', icon: <FaCode /> },
    { id: 3, title: 'Проект 3', type: 'project', description: 'Здесь будет описание проекта', icon: <FaCode /> },
    { id: 4, title: 'Проект 4', type: 'project', description: 'Здесь будет описание проекта', icon: <FaCode /> },
  ];

  const emptyDocuments = [
    { id: 1, title: 'Диплом бакалавра', type: 'document', description: 'Документ об образовании', icon: <FaFilePdf /> },
    { id: 2, title: 'Диплом магистра', type: 'document', description: 'Документ об образовании', icon: <FaFilePdf /> },
    { id: 3, title: 'Трудовая книжка', type: 'document', description: 'Копия трудовой книжки', icon: <FaFilePdf /> },
  ];

  const emptyCertificates = [
    { id: 1, title: 'Сертификат менеджмент', type: 'certificate', description: 'Курс по менеджменту', icon: <FaCertificate /> },
    { id: 2, title: 'Сертификат 1С', type: 'certificate', description: 'Курс по 1С:Предприятие', icon: <FaCertificate /> },
    { id: 3, title: 'Сертификат английского', type: 'certificate', description: 'Уровень B2', icon: <FaCertificate /> },
  ];

  const emptyGraphics = [
    { id: 1, title: 'Пример чертежа', type: 'graphic', description: 'Технический чертеж', icon: <FaImage /> },
    { id: 2, title: 'Схема процесса', type: 'graphic', description: 'Технологическая схема', icon: <FaImage /> },
  ];

  return (
    <div className="portfolio-page">
      <div className="container">
        <div className="portfolio-header">
          <h1 className="section-title">Портфолио</h1>
          <p className="page-subtitle">
            Здесь будут размещены проекты, документы и сертификаты. 
          </p>
        </div>

        <div className="portfolio-section">
          <h2 className="section-subtitle">
            <FaCode /> Проекты
          </h2>
          <p className="section-description">
            Проекты и разработки
          </p>
          <div className="portfolio-grid">
            {emptyProjects.map(item => (
              <div key={item.id} className="portfolio-item empty-item">
                <div className="item-icon">{item.icon}</div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <div className="placeholder-text">*Файлы проекта*</div>
              </div>
            ))}
          </div>
        </div>

        <div className="portfolio-section">
          <h2 className="section-subtitle">
            <FaFilePdf /> Документы
          </h2>
          <p className="section-description">
            Дипломы, свидетельства, трудовые документы
          </p>
          <div className="portfolio-grid">
            {emptyDocuments.map(item => (
              <div key={item.id} className="portfolio-item empty-item">
                <div className="item-icon">{item.icon}</div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <div className="placeholder-text">*PDF документ*</div>
              </div>
            ))}
          </div>
        </div>

        <div className="portfolio-section">
          <h2 className="section-subtitle">
            <FaCertificate /> Сертификаты
          </h2>
          <p className="section-description">
            Сертификаты курсов, тренингов, повышения квалификации
          </p>
          <div className="portfolio-grid">
            {emptyCertificates.map(item => (
              <div key={item.id} className="portfolio-item empty-item">
                <div className="item-icon">{item.icon}</div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <div className="placeholder-text">*Cертификат*</div>
              </div>
            ))}
          </div>
        </div>

        <div className="portfolio-section">
          <h2 className="section-subtitle">
            <FaImage /> Графика и чертежи
          </h2>
          <p className="section-description">
            Чертежи, схемы, визуализации проектов
          </p>
          <div className="portfolio-grid">
            {emptyGraphics.map(item => (
              <div key={item.id} className="portfolio-item empty-item">
                <div className="item-icon">{item.icon}</div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <div className="placeholder-text">*Изображение*</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Portfolio;