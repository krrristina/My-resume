import { 
  FaEnvelope, 
  FaPhone, 
  FaMapMarkerAlt, 
  FaLinkedin, 
  FaTelegram, 
  FaGithub,
  FaPaperPlane,
  FaDownload,
  FaFacebook,
  FaWhatsapp
} from 'react-icons/fa';
import { useState } from 'react';

function Contacts() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const contacts = [
    { icon: <FaEnvelope />, label: 'Email', value: 'kristina.sorokina@gmail.com' },
    { icon: <FaPhone />, label: 'Телефон', value: '+7 (902) 944-XX-84' },
    { icon: <FaMapMarkerAlt />, label: 'Местоположение', value: 'Москва, Россия' },
  ];

  const socials = [
    { 
      icon: <FaWhatsapp />, 
      name: 'Whatsapp', 
      color: '#00b54bff',
      url: 'https://linkedin.com/in/example' 
    },
    { 
      icon: <FaTelegram />, 
      name: 'Telegram', 
      color: '#0088cc',
      url: 'https://t.me/example' 
    },
    { 
      icon: <FaGithub />, 
      name: 'GitHub', 
      color: '#333',
      url: 'https://github.com/example' 
    },
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Сообщение отправлено! В реальном проекте здесь будет подключение к email-сервису.');
    setFormData({ name: '', email: '', message: '' });
  };

  const handleSocialClick = (platform, e) => {
    e.preventDefault();
    alert(`В реальном проекте здесь будет переход на ${platform}.`);
  };

  const handleCVDownload = () => {
    alert('Резюме будет скачано в реальном проекте.');
  };

  return (
    <div className="contacts-page" style={{ paddingTop: '100px', minHeight: '100vh' }}>
      <div className="container">
        <h1 className="section-title">Контакты</h1>
        
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: '1fr 1fr', 
          gap: '60px',
          marginBottom: '60px'
        }}>
          <div>
            <h2 style={{ marginBottom: '30px', fontSize: '1.8rem' }}>Свяжитесь со мной</h2>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '25px', marginBottom: '40px' }}>
              {contacts.map((contact) => (
                <div key={contact.label} style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                  <div style={{
                    width: '60px',
                    height: '60px',
                    borderRadius: '12px',
                    background: 'var(--gradient-primary)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'white',
                    fontSize: '1.5rem',
                    flexShrink: 0
                  }}>
                    {contact.icon}
                  </div>
                  <div>
                    <div style={{ color: 'var(--text-tertiary)', fontSize: '0.9rem' }}>{contact.label}</div>
                    <div style={{ fontSize: '1.2rem', fontWeight: '600' }}>{contact.value}</div>
                  </div>
                </div>
              ))}
            </div>

            <div>
              <h3 style={{ marginBottom: '20px', fontSize: '1.2rem' }}>Социальные сети:</h3>
              <div style={{ display: 'flex', gap: '15px' }}>
                {socials.map((social) => (
                  <button
                    key={social.name}
                    style={{
                      width: '55px',
                      height: '55px',
                      borderRadius: '12px',
                      background: social.color,
                      border: 'none',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'white',
                      fontSize: '1.5rem',
                      cursor: 'pointer',
                      transition: 'all 0.3s ease'
                    }}
                    onClick={(e) => handleSocialClick(social.name, e)}
                    aria-label={`Ссылка на ${social.name}`}
                    title={`Перейти на ${social.name}`}
                    onMouseOver={(e) => e.target.style.transform = 'translateY(-5px) scale(1.1)'}
                    onMouseOut={(e) => e.target.style.transform = 'none'}
                  >
                    {social.icon}
                  </button>
                ))}
              </div>
            </div>

            <div style={{ marginTop: '40px' }}>
              <button 
                className="btn btn-secondary" 
                onClick={handleCVDownload}
                style={{ width: '100%' }}
              >
                <FaDownload /> Скачать резюме (PDF)
              </button>
            </div>
          </div>
          
          <div style={{
            background: 'var(--card-bg)',
            borderRadius: '20px',
            padding: '40px',
            border: '1px solid var(--border-color)',
            boxShadow: '0 10px 30px var(--shadow-color)'
          }}>
            <h3 style={{ marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '10px' }}>
              <FaPaperPlane style={{ color: 'var(--accent-primary)' }} /> Написать мне
            </h3>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '30px' }}>
              Отправьте сообщение, и я отвечу в ближайшее время
            </p>
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <input 
                type="text" 
                name="name"
                placeholder="Ваше имя" 
                value={formData.name}
                onChange={handleInputChange}
                required
                style={{
                  width: '100%',
                  padding: '16px',
                  background: 'var(--bg-primary)',
                  border: '1px solid var(--border-color)',
                  borderRadius: '12px',
                  fontSize: '1rem'
                }}
              />
              <input 
                type="email" 
                name="email"
                placeholder="Ваш email" 
                value={formData.email}
                onChange={handleInputChange}
                required
                style={{
                  width: '100%',
                  padding: '16px',
                  background: 'var(--bg-primary)',
                  border: '1px solid var(--border-color)',
                  borderRadius: '12px',
                  fontSize: '1rem'
                }}
              />
              <textarea 
                name="message"
                placeholder="Ваше сообщение..." 
                rows="5"
                value={formData.message}
                onChange={handleInputChange}
                required
                style={{
                  width: '100%',
                  padding: '16px',
                  background: 'var(--bg-primary)',
                  border: '1px solid var(--border-color)',
                  borderRadius: '12px',
                  fontSize: '1rem',
                  resize: 'vertical',
                  fontFamily: 'inherit'
                }}
              ></textarea>
              <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                <FaPaperPlane /> Отправить сообщение
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Contacts;