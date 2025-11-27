import React from 'react';
import styles from './Services.module.css';

const services = [
  {
    title: 'Financiamiento a Medida',
    description: 'Ofrecemos planes de financiamiento flexibles que se adaptan a tu presupuesto. Trabajamos con una amplia red de bancos para conseguirte las mejores tasas.',
    icon: '💰',
  },
  {
    title: 'Mantenimiento Premium',
    description: 'Nuestro taller especializado cuenta con la última tecnología para el diagnóstico y reparación de vehículos de alta gama. Confía en nuestros expertos.',
    icon: '🔧',
  },
  {
    title: 'Trade-In y Consignación',
    description: '¿Quieres cambiar tu auto actual? Te ofrecemos una tasación justa para que lo entregues como parte de pago o lo dejes en consignación.',
    icon: '🔄',
  },
  {
    title: 'Asesoría Personalizada',
    description: 'Nuestro equipo de ventas te guiará en todo el proceso de compra, desde la elección del modelo hasta la entrega de tu nuevo vehículo.',
    icon: '👨‍💼',
  },
];

const Services = () => {
  return (
    <div className={styles.services}>
      <div className={styles.hero}>
        <h1>Nuestros Servicios</h1>
        <p>Calidad y confianza en cada paso</p>
      </div>
      <div className={styles.grid}>
        {services.map((service, index) => (
          <div className={styles.card} key={index}>
            <div className={styles.icon}>{service.icon}</div>
            <h2>{service.title}</h2>
            <p>{service.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Services;