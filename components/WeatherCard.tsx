'use client';

import { useState } from 'react';
import styles from './WeatherCard.module.css';

interface WeatherData {
  city: string;
  temperature: number;
  unit: string;
  condition: string;
  humidity: number;
  windSpeed: number;
  icon: string;
}

export default function WeatherCard({ data }: { data: WeatherData }) {
  const [unit, setUnit] = useState(data.unit);
  const tempC = data.unit === 'celsius' ? data.temperature : Math.round((data.temperature - 32) * 5 / 9);
  const displayed = unit === 'celsius' ? tempC : Math.round(tempC * 9 / 5 + 32);

  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <span className={styles.icon}>{data.icon}</span>
        <div>
          <h3 className={styles.city}>{data.city}</h3>
          <p className={styles.condition}>{data.condition}</p>
        </div>
        <button
          className={styles.toggle}
          onClick={() => setUnit(u => u === 'celsius' ? 'fahrenheit' : 'celsius')}
          id={`weather-toggle-${data.city.replace(/\s+/g, '-').toLowerCase()}`}
        >
          °{unit === 'celsius' ? 'F' : 'C'}
        </button>
      </div>
      <div className={styles.temp}>
        {displayed}°{unit === 'celsius' ? 'C' : 'F'}
      </div>
      <div className={styles.details}>
        <div className={styles.detail}>
          <span className={styles.detailIcon}>💧</span>
          <span>{data.humidity}%</span>
          <span className={styles.detailLabel}>Humidity</span>
        </div>
        <div className={styles.detail}>
          <span className={styles.detailIcon}>💨</span>
          <span>{data.windSpeed} km/h</span>
          <span className={styles.detailLabel}>Wind</span>
        </div>
      </div>
    </div>
  );
}
