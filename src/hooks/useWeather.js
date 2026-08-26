// src/hooks/useWeather.js
import { useCallback, useEffect, useState } from 'react';
import { DEFAULT_CITY } from '../constants/cities';
import { fetchWeatherByCity } from '../services/weatherService';

export function useWeather(initialCity = DEFAULT_CITY) {
  const [city, setCity] = useState(initialCity);
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState(null);

  const load = useCallback(async (targetCity, { isRefresh = false } = {}) => {
    isRefresh ? setRefreshing(true) : setLoading(true);
    setError(null);
    try {
      const data = await fetchWeatherByCity(targetCity.value, targetCity.label);
      setWeather(data);
    } catch (err) {
      setError(err);
    } finally {
      isRefresh ? setRefreshing(false) : setLoading(false);
    }
  }, []);

  useEffect(() => {
    load(city);
  }, [city, load]);

  const changeCity = useCallback((newCity) => {
    setCity(newCity);
  }, []);

  const refresh = useCallback(() => {
    load(city, { isRefresh: true });
  }, [city, load]);

  return { city, weather, loading, refreshing, error, changeCity, refresh };
}
