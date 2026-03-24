import GoldButton from '@/components/ui/GoldButton/GoldButton';

import styles from './not-found.module.scss';

export default function NotFoundPage() {
  return (
    <main className={styles.page}>
      <span className={styles.code}>404</span>
      <h1>Page Not Found</h1>
      <p>The page you are looking for does not exist.</p>
      <GoldButton href="/" variant="filled">
        Return Home
      </GoldButton>
    </main>
  );
}
