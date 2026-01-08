import React, { useContext } from 'react';

const CardFolio = ({ children, classes, vh }) => {
  return (
    <main
      id="card-folio"
      className="container relative flex w-full pt-16 m-auto mb-5 overflow-hidden align-middle transition-all duration-300 ease-in-out rounded-2xl sm:px-14 pb-14 bg-white/10 backdrop-blur-xl border border-white/20 shadow-xl dark:shadow-glow/20"
    >
      <div className="w-full " style={{ height: `${vh}` }}>
        {children}
      </div>
    </main>
  );
};

export default CardFolio;
