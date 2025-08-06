// lib/useWeatherData.ts
import { useEffect, useState } from 'react';
import axios from 'axios';

export function useWeatherData(lat: number, lon: number, selectedTime: string) {
  const [data, setData] = useState<{ [time: string]: number }>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchWeather = async () => {
      setLoading(true);
      try {
        const response = await axios.get('https://api.open-meteo.com/v1/forecast', {
          params: {
            latitude: lat,
            longitude: lon,
            hourly: 'temperature_2m',
            start_date: selectedTime.split('T')[0],
            end_date: selectedTime.split('T')[0],
            timezone: 'auto',
          },
        });

        const times = response.data.hourly.time;
        const temps = response.data.hourly.temperature_2m;
        const weatherMap: { [time: string]: number } = {};

        times.forEach((time: string, index: number) => {
          weatherMap[time] = temps[index];
        });

        setData(weatherMap);
      } catch (error) {
        console.error('Weather fetch error:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchWeather();
  }, [lat, lon, selectedTime]);

  return { data, loading };
}
