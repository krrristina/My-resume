import Hero from '../components/Hero';

function Home() {
  return (
    <div className="home-page">
      <Hero />
      <div className="container" style={{ 
        padding: '100px 0', 
        textAlign: 'center',
        background: 'var(--gradient-secondary)',
        borderRadius: '20px',
        margin: '50px auto',
        maxWidth: '800px'
      }}>
        <h2 style={{ marginBottom: '20px', color: 'var(--text-primary)' }}>
          Добро пожаловать на мой сайт-резюме!
        </h2>
        <p style={{ 
          fontSize: '1.2rem', 
          color: 'var(--text-secondary)',
          lineHeight: '1.6',
          marginBottom: '30px'
        }}>
          Меню навигации для перехода между разделами:
        </p>
        <div style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: '15px',
          justifyContent: 'center',
          marginTop: '30px'
        }}>
          <a href="/about" className="btn btn-primary" style={{ textDecoration: 'none' }}>
            Обо мне
          </a>
          <a href="/experience" className="btn btn-secondary" style={{ textDecoration: 'none' }}>
            Опыт работы
          </a>
          <a href="/education" className="btn btn-primary" style={{ textDecoration: 'none' }}>
            Образование
          </a>
          <a href="/skills" className="btn btn-secondary" style={{ textDecoration: 'none' }}>
            Навыки
          </a>
        </div>
      </div>
    </div>
  );
}

export default Home;