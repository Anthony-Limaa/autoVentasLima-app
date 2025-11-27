import React from 'react';
import { useInView } from 'react-intersection-observer';
import styles from './ServicesSection.module.css';

const ServicesSection = () => {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });

  return (
    <section ref={ref} className={`${styles.services} ${inView ? styles.isVisible : ''}`}>
      <div className={styles.content}>
        <div className={styles.textContainer}>
          <h2 className={styles.title}>Financiamiento Flexible</h2>
          <p className={styles.description}>
            Ofrecemos planes de financiamiento a tu medida para que puedas conducir el auto de tus sueños hoy mismo.
          </p>
          <button className={styles.ctaButton}>Conoce Más</button>
        </div>
        <div className={styles.imageContainer}>
          {/* Optional: Placeholder for an image related to financing or services */}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;