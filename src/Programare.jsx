import { useRef, useState, useEffect  } from 'react';
import emailjs from '@emailjs/browser';
import DatePicker, { registerLocale } from 'react-datepicker';
import ro from 'date-fns/locale/ro';
import 'react-datepicker/dist/react-datepicker.css';
import './datepicker-custom.css';

registerLocale('ro', ro);

export default function Programare() {
  const form = useRef();
  const [data, setData] = useState(null);
  const [ora, setOra] = useState('');

  const trimiteProgramare = (e) => {
    e.preventDefault();

    emailjs.sendForm(
      'YOUR_SERVICE_ID',
      'YOUR_TEMPLATE_ID',
      form.current,
      'YOUR_PUBLIC_KEY'
    )
    .then(() => {
      alert('Programarea a fost trimisă cu succes!');
      form.current.reset();
      setData(null);
      setOra('');
    })
    .catch((error) => {
      console.error('Eroare:', error);
      alert('A apărut o problemă. Încearcă din nou.');
    });
  };

const [isMobile, setIsMobile] = useState(false);
useEffect(() => {
  const checkMobile = () => setIsMobile(window.innerWidth <= 600);
  checkMobile();
  window.addEventListener('resize', checkMobile);
  return () => window.removeEventListener('resize', checkMobile);
}, []);


  return (
    <section className="section">
      <h2 className="title">📅 Programează o curățare</h2>
      <form ref={form} onSubmit={trimiteProgramare} className="form">
        <input type="text" name="nume" placeholder="Nume complet" required className="input" />
        <input type="tel" name="telefon" placeholder="Telefon" required className="input" />
        <input type="email" name="email" placeholder="Email" required className="input" />
        <input type="text" name="adresa" placeholder="Adresa completă" required className="input" />

        <label className="label">Data dorită:</label>
        <div className="date-wrapper">
          <DatePicker
            selected={data}
            onChange={(date) => {
              setData(date);
              document.activeElement.blur(); // închide automat calendarul
            }}
            name="data"
            dateFormat="dd/MM/yyyy"
            required
            locale="ro"
            calendarStartDay={1}
            popperPlacement="bottom"
            className="react-datepicker-styled"
            withPortal={isMobile}
          />
          <span className="calendar-icon">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="#00b894" viewBox="0 0 24 24">
              <path d="M19 4h-1V2h-2v2H8V2H6v2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 16H5V9h14v11zm0-13H5V6h14v1z" />
            </svg>
          </span>
        </div>

        <label className="label">Interval orar:</label>
        <select
          name="interval_orar"
          value={ora}
          onChange={(e) => setOra(e.target.value)}
          required
          className="input"
        >
          <option value="">Selectează ora</option>
          <option value="08:00 - 10:00">08:00 - 10:00</option>
          <option value="10:00 - 12:00">10:00 - 12:00</option>
          <option value="12:00 - 14:00">12:00 - 14:00</option>
          <option value="14:00 - 16:00">14:00 - 16:00</option>
          <option value="16:00 - 18:00">16:00 - 18:00</option>
          <option value="18:00 - 20:00">18:00 - 20:00</option>
          <option value="20:00 - 22:00">20:00 - 22:00</option>
        </select>

        <textarea
          name="mesaj"
          placeholder="Detalii suplimentare (opțional)"
          rows="4"
          className="input"
        />
        <button type="submit" className="button">Trimite cererea</button>
      </form>

      <div style={{ marginTop: '2rem', textAlign: 'center' }}>
        <a
          href="https://wa.me/400751660678"
          target="_blank"
          rel="noopener noreferrer"
          className="whatsapp"
        >
          📲 Contactează-mă pe WhatsApp
        </a>
      </div>
    </section>
  );
}