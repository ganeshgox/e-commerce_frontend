import React from 'react';

const Footer = () => (
  <footer style={{ background: '#f1f1f1', color: '#333', padding: '1rem', marginTop: '2rem', textAlign: 'center' }}>
    <p>&copy; {new Date().getFullYear()} E-Commerce Platform. All rights reserved.</p>
  </footer>
);

export default Footer;
