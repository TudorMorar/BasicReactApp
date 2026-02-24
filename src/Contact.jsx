import React from 'react';
import './Contact.css';

const Contact = () => {
  return (
    <section className="contact-section">
      <h2 style={{ textAlign: 'center', marginBottom: '1.5rem' }}>📞 Contactează-mă</h2>

      <p style={{ lineHeight: '1.6', marginBottom: '2rem' }}>
        Pentru programări, întrebări sau colaborări, mă poți contacta prin oricare dintre metodele de mai jos.
        Răspund prompt și cu plăcere!
      </p>

      <div className="contact-grid">
        <div>
          <h3>📱 Telefon & WhatsApp</h3>
          <p><strong>+40 751660678</strong></p>
        </div>
        <div>
          <h3>✉️ Email</h3>
          <p><strong>curatare@servicii.ro</strong></p>
        </div>
        <div>
          <h3>📘 Facebook</h3>
          <p><a href="https://facebook.com/curatareprofesionala" target="_blank" rel="noopener noreferrer">facebook.com/curatareprofesionala</a></p>
        </div>
        <div>
          <h3>📸 Instagram</h3>
          <p><a href="https://instagram.com/curatareprofesionala" target="_blank" rel="noopener noreferrer">@curatareprofesionala</a></p>
        </div>
        <div>
          <h3>🎵 TikTok</h3>
          <p><a href="https://tiktok.com/@curatareprofesionala" target="_blank" rel="noopener noreferrer">@curatareprofesionala</a></p>
        </div>
      </div>

      <h2 style={{ marginBottom: '1rem' }}>📝 Trimite un mesaj</h2>
      <form style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <input type="text" placeholder="Nume" required className="contact-input" />
        <input type="email" placeholder="Email" required className="contact-input" />
        <textarea placeholder="Mesajul tău..." rows="5" required className="contact-input" />
        <button type="submit" className="contact-button">Trimite</button>
      </form>
    </section>
  );
};


export default Contact;