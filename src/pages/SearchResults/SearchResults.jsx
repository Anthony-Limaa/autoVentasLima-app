import React, { useEffect, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useSearch } from '../../hooks/useSearch';
import VehicleCard from '../../components/VehicleCard/VehicleCard';
import styles from './SearchResults.module.css';

const SearchResults = () => {
  const [searchParams] = useSearchParams();
  const query = useMemo(() => searchParams.get('q'), [searchParams]);
  const { searchResults, search } = useSearch();

  useEffect(() => {
    search(query);
  }, [query, search]);

  return (
    <div className={styles.results}>
      <h1>Resultados de Búsqueda para: "{query}"</h1>
      <div className={styles.grid}>
        {searchResults.length > 0 ? (
          searchResults.map((vehicle) => (
            <VehicleCard key={vehicle.id} vehicle={vehicle} />
          ))
        ) : (
          <p>No se encontraron vehículos que coincidan con tu búsqueda.</p>
        )}
      </div>
    </div>
  );
};

export default SearchResults;
