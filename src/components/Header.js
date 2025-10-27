import React from 'react';

function Header() {
  return (
    <header style={{ backgroundColor: '#2E8B57', color: 'white', padding: '10px' }}>
      <h1>The Project Smile</h1>
      <nav>
        <a href="#" style={{ color: 'white', margin: '0 10px' }}>Home</a>
        <a href="#" style={{ color: 'white', margin: '0 10px' }}>About</a>
        <a href="#" style={{ color: 'white', margin: '0 10px' }}>Programs</a>
        <a href="#" style={{ color: 'white', margin: '0 10px' }}>Contact</a>
      </nav>
    </header>
  );
}

export default Header;
