import React from 'react';
import { useInView } from 'react-intersection-observer';
import { Link } from 'react-router-dom';
import styles from './VehicleCard.module.css';

const VehicleCard = ({ vehicle, index }) => {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <div
      ref={ref}
      className={`${styles.card} ${inView ? styles.isVisible : ''}`}
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      <div className={styles.imageContainer}>
        <img src={vehicle.imageUrl} alt={vehicle.model} />
      </div>
      <div className={styles.cardContent}>
        <h3 className={styles.model}>{`${vehicle.make} ${vehicle.model} ${vehicle.year}`}</h3>
        <p className={styles.price}>{vehicle.price}</p>
        <Link to={`/vehicle/${vehicle.id}`} className={styles.ctaButton}>
          Ver Detalles
        </Link>
      </div>
    </div>
  );
};

export default VehicleCard;