'use client';

import styles from './ChartCard.module.css';

interface ChartData {
  title: string;
  type: 'bar' | 'line';
  labels: string[];
  values: number[];
  unit: string;
}

export default function ChartCard({ data }: { data: ChartData }) {
  const max = Math.max(...data.values);
  const min = Math.min(...data.values);
  const range = max - min || 1;

  return (
    <div className={styles.card}>
      <h3 className={styles.title}>{data.title}</h3>
      <div className={styles.chart}>
        {data.type === 'bar' ? (
          <div className={styles.bars}>
            {data.values.map((val, i) => (
              <div key={i} className={styles.barGroup}>
                <div className={styles.barWrapper}>
                  <div
                    className={styles.bar}
                    style={{ height: `${((val - min) / range) * 80 + 10}%` }}
                    title={`${val}${data.unit}`}
                  />
                </div>
                <div className={styles.barLabel}>{data.labels[i]}</div>
                <div className={styles.barValue}>{val}{data.unit}</div>
              </div>
            ))}
          </div>
        ) : (
          <div className={styles.lineChart}>
            <svg viewBox={`0 0 ${data.values.length * 80} 120`} className={styles.svg}>
              <defs>
                <linearGradient id="lineGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#818cf8" stopOpacity="0.4" />
                  <stop offset="100%" stopColor="#818cf8" stopOpacity="0" />
                </linearGradient>
              </defs>
              {/* Area fill */}
              <path
                d={`M ${data.values.map((v, i) =>
                  `${i * 80 + 40},${100 - ((v - min) / range) * 80}`
                ).join(' L ')} L ${(data.values.length - 1) * 80 + 40},100 L 40,100 Z`}
                fill="url(#lineGrad)"
              />
              {/* Line */}
              <polyline
                points={data.values.map((v, i) =>
                  `${i * 80 + 40},${100 - ((v - min) / range) * 80}`
                ).join(' ')}
                fill="none"
                stroke="#818cf8"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {/* Dots */}
              {data.values.map((v, i) => (
                <circle
                  key={i}
                  cx={i * 80 + 40}
                  cy={100 - ((v - min) / range) * 80}
                  r="4"
                  fill="#818cf8"
                  stroke="#1e1b4b"
                  strokeWidth="2"
                />
              ))}
            </svg>
            <div className={styles.lineLabels}>
              {data.labels.map((label, i) => (
                <div key={i} className={styles.lineLabel}>{label}</div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
