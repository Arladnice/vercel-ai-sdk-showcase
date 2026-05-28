import Chat from '@/components/Chat';
import styles from './page.module.css';

export default function Home() {
  return (
    <main className={styles.main}>
      {/* Background grid */}
      <div className={styles.bgGrid} aria-hidden="true" />
      {/* Glow orbs */}
      <div className={styles.glow1} aria-hidden="true" />
      <div className={styles.glow2} aria-hidden="true" />

      {/* Header */}
      <header className={styles.header}>
        <div className={styles.headerInner}>
          <div className={styles.logo}>
            <span className={styles.logoIcon}>⚡</span>
            <span className={styles.logoText}>AI SDK Showcase</span>
          </div>
          <div className={styles.badges}>
            <span className={styles.badge}>Vercel AI SDK</span>
            <span className={styles.badge}>Google Gemini</span>
            <span className={styles.badge}>Next.js 15</span>
          </div>
        </div>
      </header>

      {/* Chat */}
      <section className={styles.chatSection}>
        <Chat />
      </section>
    </main>
  );
}
