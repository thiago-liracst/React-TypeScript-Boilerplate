import React from 'react';
import { PageProps } from '../../types';
import './About.css';

const About: React.FC<PageProps> = () => {
  return (
    <div className="about">
      <div className="container">
        <section className="about-header">
          <h1>Sobre Nós</h1>
          <p className="about-intro">
            Somos apaixonados por criar experiências digitais excepcionais
            usando as tecnologias mais modernas.
          </p>
        </section>

        <section className="about-content">
          <div className="about-text">
            <h2>Nossa Missão</h2>
            <p>
              Desenvolvemos soluções web modernas, rápidas e confiáveis usando
              React e TypeScript. Nossa equipe se dedica a criar aplicações que
              não apenas atendem às necessidades dos usuários, mas também
              proporcionam uma experiência excepcional.
            </p>

            <h2>Por que React e TypeScript?</h2>
            <p>
              Escolhemos essas tecnologias porque elas nos permitem criar
              aplicações:
            </p>
            <ul>
              <li>Mais seguras com tipagem estática</li>
              <li>Mais maintíveis e escaláveis</li>
              <li>Com melhor experiência do desenvolvedor</li>
              <li>Com performance otimizada</li>
            </ul>
          </div>
        </section>
      </div>
    </div>
  );
};

export default About;
