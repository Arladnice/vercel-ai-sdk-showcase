'use client';

import styles from './ProductGrid.module.css';

interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  rating: number;
  emoji: string;
}

interface ProductData {
  query: string;
  products: Product[];
  total: number;
}

export default function ProductGrid({ data }: { data: ProductData }) {
  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <span className={styles.query}>Results for "{data.query}"</span>
        <span className={styles.count}>{data.total} items</span>
      </div>
      <div className={styles.grid}>
        {data.products.map((product) => (
          <div key={product.id} className={styles.card} id={`product-${product.id}`}>
            <div className={styles.emoji}>{product.emoji}</div>
            <div className={styles.info}>
              <div className={styles.name}>{product.name}</div>
              <div className={styles.meta}>
                <span className={styles.category}>{product.category}</span>
                <span className={styles.rating}>★ {product.rating}</span>
              </div>
            </div>
            <div className={styles.price}>${product.price}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
