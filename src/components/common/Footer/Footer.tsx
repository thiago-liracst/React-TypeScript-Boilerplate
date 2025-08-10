import React from 'react';
import './Footer.css';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>MeuSite</h3>
            <p>
              Criando experiências digitais incríveis com React e TypeScript.
            </p>
          </div>

          <div className="footer-section">
            <h4>Links Úteis</h4>
            <ul>
              <li>
                <a href="/">Início</a>
              </li>
              <li>
                <a href="/about">Sobre</a>
              </li>
              <li>
                <a href="/contact">Contato</a>
              </li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>Contato</h4>
            <p>email@exemplo.com</p>
            <p>(11) 99999-9999</p>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {currentYear} MeuSite. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
