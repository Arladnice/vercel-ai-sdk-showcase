'use client';

import styles from './StockCard.module.css';

interface StockData {
  ticker: string;
  company: string;
  price: number;
  change: number;
  changePercent: number;
  currency: string;
  timestamp: string;
}

export default function StockCard({ data }: { data: StockData }) {
  const isPositive = data.change >= 0;

  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <div className={styles.ticker}>{data.ticker}</div>
        <div className={`${styles.badge} ${isPositive ? styles.positive : styles.negative}`}>
          {isPositive ? '▲' : '▼'} {Math.abs(data.changePercent).toFixed(2)}%
        </div>
      </div>
      <div className={styles.company}>{data.company}</div>
      <div className={styles.price}>
        {data.currency === 'USD' ? '$' : data.currency}{data.price.toFixed(2)}
      </div>
      <div className={`${styles.change} ${isPositive ? styles.positive : styles.negative}`}>
        {isPositive ? '+' : ''}{data.change.toFixed(2)} today
      </div>
      <div className={styles.timestamp}>
        Last updated: {new Date(data.timestamp).toLocaleTimeString()}
      </div>
    </div>
  );
}
