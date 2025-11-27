import React from 'react';
import VehicleCard from '../VehicleCard/VehicleCard';
import styles from './FeaturedCatalog.module.css';
import { vehicles } from '../../data/vehicles';

const FeaturedCatalog = () => {
  // You can add logic here to select specific vehicles to feature,
  // but for now, we'll show all of them.
  const featuredVehicles = vehicles;

  return (
    <section className={styles.catalog}>
      <h2 className={styles.title}>Modelos Populares</h2>
      <div className={styles.grid}>
        {featuredVehicles.map((vehicle, index) => (
          <VehicleCard key={vehicle.id} vehicle={vehicle} index={index} />
        ))}
      </div>
    </section>
  );
};

export default FeaturedCatalog;