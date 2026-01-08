import React from 'react';

const CardFolio = ({ children, classes, vh }) => {
  return (
    <main
      id="card-folio"
      className="card card-glass container relative flex w-full pt-16 m-auto mb-5 overflow-hidden align-middle sm:px-14 pb-14"
      style={{
        borderRadius: 'var(--radius-xl)',
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
        background: 'rgba(255, 255, 255, 0.08)',
        border: '1px solid rgba(255, 255, 255, 0.15)',
        boxShadow: 'var(--shadow-xl), var(--shadow-glow-primary)'
      }}
    >
      <div className="w-full" style={{ height: `${vh}` }}>
        {children}
      </div>
    </main>
  );
};

export default CardFolio;
