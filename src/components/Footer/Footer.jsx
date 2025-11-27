import React from 'react';
import styles from './Footer.module.css';

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles.footerContent}>
        <div className={styles.logoSection}>
          <a href="/" className={styles.logo}>Autoventas Lima</a>
          <p className={styles.description}>
            Calidad y confianza en cada vehículo.
          </p>
        </div>
        <div className={styles.linksSection}>
          <h4>Quick Links</h4>
          <ul>
            <li><a href="/">Home</a></li>
            <li><a href="/vehicles">Vehículos</a></li>
            <li><a href="/services">Servicios</a></li>
            <li><a href="/contact">Contacto</a></li>
          </ul>
        </div>
        <div className={styles.socialSection}>
          <h4>Síguenos</h4>
          <div className={styles.socialLinks}>
            <a href="#" aria-label="Facebook">FB</a>
            <a href="#" aria-label="Instagram">IG</a>
            <a href="#" aria-label="Twitter">TW</a>
          </div>
        </div>
      </div>
      <div className={styles.copyright}>
        <p>&copy; {new Date().getFullYear()} Autoventas Lima. Todos los derechos reservados.</p>
      </div>
    </footer>
  );
};

export default Footer;