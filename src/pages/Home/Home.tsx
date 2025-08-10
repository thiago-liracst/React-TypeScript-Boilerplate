import React from 'react';
import Button from '../../components/ui/Button/Button';
import { PageProps } from '../../types';
import './Home.css';

const Home: React.FC<PageProps> = ({ title = 'Bem-vindo ao MeuSite' }) => {
  const handleGetStarted = () => {
    console.log('Começar agora clicado!');
  };

  const handleLearnMore = () => {
    window.location.href = '/about';
  };

  return (
    <div className="home">
      <section className="hero">
        <div className="container">
          <div className="hero-content">
            <h1 className="hero-title">{title}</h1>
            <p className="hero-description">
              Desenvolvido com React e TypeScript para oferecer a melhor
              experiência. Explore todas as funcionalidades e descubra o que
              podemos fazer juntos.
            </p>
            <div className="hero-actions">
              <Button variant="primary" size="large" onClick={handleGetStarted}>
                Começar Agora
              </Button>
              <Button variant="outline" size="large" onClick={handleLearnMore}>
                Saiba Mais
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="features">
        <div className="container">
          <h2>Principais Recursos</h2>
          <div className="features-grid">
            <div className="feature-card">
              <h3>⚡ Performance</h3>
              <p>Otimizado para velocidade e eficiência máximas.</p>
            </div>
            <div className="feature-card">
              <h3>🔧 TypeScript</h3>
              <p>Código mais seguro e manutenível com tipagem estática.</p>
            </div>
            <div className="feature-card">
              <h3>📱 Responsivo</h3>
              <p>Funciona perfeitamente em todos os dispositivos.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
