import React from 'react';
import VehicleCard from '../../components/VehicleCard/VehicleCard';
import { vehicles } from '../../data/vehicles';
import styles from './Vehicles.module.css';

const Vehicles = () => {
  return (
    <div className={styles.vehicles}>
      <h1>Nuestro Catálogo Completo</h1>
      <div className={styles.grid}>
        {vehicles.map((vehicle, index) => (
          <VehicleCard key={vehicle.id} vehicle={vehicle} index={index} />
        ))}
      </div>
    </div>
  );
};

export default Vehicles;
