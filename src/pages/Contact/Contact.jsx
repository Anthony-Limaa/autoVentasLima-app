import React from 'react';
import styles from './Contact.module.css';

const Contact = () => {
  return (
    <div className={styles.contact}>
      <div className={styles.hero}>
        <h1>Contáctanos</h1>
        <p>Estamos aquí para ayudarte</p>
      </div>
      <div className={styles.content}>
        <div className={styles.formContainer}>
          <h2>Envíanos un Mensaje</h2>
          <form>
            <input type="text" placeholder="Tu Nombre" required />
            <input type="email" placeholder="Tu Correo Electrónico" required />
            <textarea placeholder="Tu Mensaje" rows="6" required></textarea>
            <button type="submit">Enviar Mensaje</button>
          </form>
        </div>
        <div className={styles.infoContainer}>
          <h2>Información de Contacto</h2>
          <p><strong>Dirección:</strong> Av. Las Américas, Ciudad de Guatemala</p>
          <p><strong>Teléfono:</strong> +502 47087182</p>
          <p><strong>Email:</strong> info@autoventaslima.com</p>
          <div className={styles.map}>
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d123564.3312387796!2d-90.56399281944813!3d14.62635955526343!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8589a186b6410427%3A0x8405443a579b36d!2sCiudad%20de%20Guatemala%2C%20Guatemala!5e0!3m2!1ses-419!2sgt!4v1633022456541!5m2!1ses-419!2sgt"
              width="100%"
              height="300"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
            ></iframe>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
