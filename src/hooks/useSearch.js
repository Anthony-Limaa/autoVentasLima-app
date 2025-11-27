import { useState } from 'react';
import { vehicles } from '../data/vehicles';

export const useSearch = () => {
  const [searchResults, setSearchResults] = useState([]);

  const search = (query) => {
    if (!query) {
      setSearchResults([]);
      return;
    }

    const lowerCaseQuery = query.toLowerCase();
    const results = vehicles.filter((vehicle) => {
      const { make, model, year, tags } = vehicle;
      const searchableText = [make, model, year, ...tags].join(' ').toLowerCase();
      return searchableText.includes(lowerCaseQuery);
    });

    setSearchResults(results);
  };

  return { searchResults, search };
};