import React, { useState } from 'react';
import Button from '../../components/ui/Button/Button';
import { PageProps } from '../../types';
import './Contact.css';

interface ContactForm {
  name: string;
  email: string;
  message: string;
}

const Contact: React.FC<PageProps> = () => {
  const [form, setForm] = useState<ContactForm>({
    name: '',
    email: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simular envio
    setTimeout(() => {
      console.log('Formulário enviado:', form);
      alert('Mensagem enviada com sucesso!');
      setForm({ name: '', email: '', message: '' });
      setIsSubmitting(false);
    }, 1000);
  };

  return (
    <div className="contact">
      <div className="container">
        <section className="contact-header">
          <h1>Entre em Contato</h1>
          <p>Tem alguma pergunta? Adoraríamos ouvir de você!</p>
        </section>

        <div className="contact-content">
          <div className="contact-info">
            <h2>Informações de Contato</h2>
            <div className="contact-item">
              <strong>📧 Email:</strong>
              <p>contato@meusite.com</p>
            </div>
            <div className="contact-item">
              <strong>📞 Telefone:</strong>
              <p>(11) 99999-9999</p>
            </div>
            <div className="contact-item">
              <strong>📍 Endereço:</strong>
              <p>São Paulo, SP - Brasil</p>
            </div>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name">Nome *</label>
              <input
                type="text"
                id="name"
                name="name"
                value={form.name}
                onChange={handleInputChange}
                required
                placeholder="Seu nome"
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email *</label>
              <input
                type="email"
                id="email"
                name="email"
                value={form.email}
                onChange={handleInputChange}
                required
                placeholder="seu@email.com"
              />
            </div>

            <div className="form-group">
              <label htmlFor="message">Mensagem *</label>
              <textarea
                id="message"
                name="message"
                rows={5}
                value={form.message}
                onChange={handleInputChange}
                required
                placeholder="Sua mensagem..."
              />
            </div>

            <Button
              type="submit"
              variant="primary"
              size="large"
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Enviando...' : 'Enviar Mensagem'}
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;
