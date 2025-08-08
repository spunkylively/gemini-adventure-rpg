import React from 'react';

interface HeaderProps {
    t: {
        title: string;
        subtitle: string;
    }
}

const Header: React.FC<HeaderProps> = ({ t }) => (
  <header className="text-center">
    <h1 className="text-4xl sm:text-5xl md:text-6xl font-cinzel font-bold text-white tracking-wider">
      {t.title}
    </h1>
    <p className="text-indigo-300 mt-2 text-lg">{t.subtitle}</p>
  </header>
);

export default Header;