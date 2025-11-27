import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { vehicles } from '../../data/vehicles';
import styles from './VehicleDetails.module.css';

const VehicleDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const vehicle = vehicles.find((v) => v.id === parseInt(id));

  if (!vehicle) {
    return (
      <div className={styles.details}>
        <h2>Vehículo no encontrado</h2>
        <p>No se pudo encontrar un vehículo con el ID: {id}</p>
        <button onClick={() => navigate(-1)} className={styles.backButton}>
          &larr; Volver
        </button>
      </div>
    );
  }

  return (
    <div className={styles.details}>
      <button onClick={() => navigate(-1)} className={styles.backButton}>
        &larr; Volver
      </button>
      <div className={styles.content}>
        <div className={styles.imageGallery}>
          <img src={vehicle.imageUrl} alt={`${vehicle.make} ${vehicle.model}`} />
        </div>
        <div className={styles.info}>
          <h1>{`${vehicle.make} ${vehicle.model} ${vehicle.year}`}</h1>
          <p className={styles.price}>{vehicle.price}</p>
          <div className={styles.specs}>
            <h2>Especificaciones</h2>
            <ul>
              {vehicle.specs.map((spec, index) => (
                <li key={index}>{spec}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VehicleDetails;
