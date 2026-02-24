import React from 'react';

const PreturiCuratare = () => {
  const servicii = [
    { nume: 'Curățare canapea:', pret: '50 lei/loc' },
    { nume: 'Curățare covor:', pret: '5 lei/mp' },
    { nume: 'Curățare scaun:', pret: '5 lei/scaun' },
    { nume: 'Curățare saltea:', pret: '50 lei/loc' },
  ];

  return (
    <section style={{maxWidth: '900px', margin: '0 auto' }}>
      <h2 style={{ textAlign: 'center' }}>💧 Prețuri Curățare</h2>
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {servicii.map((serviciu, index) => (
          <li
                key={index}
                style={{
                    display: 'grid',
                    gridTemplateColumns: '1fr auto',
                    padding: '0.75rem 0',
                    borderBottom: '1px solid #eee',
                    fontSize: '1.1rem',
                    gap: '2rem',
                }}
                >
            <span>{serviciu.nume}</span>
            <span style={{ fontWeight: 'bold' }}>{serviciu.pret}</span>
        </li>
        ))}
      </ul>
    </section>
  );
};

export default PreturiCuratare;