import Link from 'next/link';
import clsx from 'clsx';

import styles from './GoldButton.module.scss';

interface GoldButtonProps {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: 'filled' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  loading?: boolean;
  disabled?: boolean;
  className?: string;
  type?: 'button' | 'submit';
  target?: string;
}

export default function GoldButton({
  children,
  href,
  onClick,
  variant = 'filled',
  size = 'md',
  loading = false,
  disabled = false,
  className,
  type = 'button',
  target,
}: GoldButtonProps) {
  const classes = clsx(styles.button, styles[variant], styles[size], className);
  const content = (
    <>
      {loading ? <span className={styles.spinner} aria-hidden="true" /> : null}
      <span>{children}</span>
    </>
  );

  if (href) {
    const external = href.startsWith('http') || href.startsWith('mailto:') || href.startsWith('tel:');

    if (external) {
      return (
        <a href={href} className={classes} target={target} rel={target === '_blank' ? 'noreferrer' : undefined}>
          {content}
        </a>
      );
    }

    return (
      <Link href={href} className={classes}>
        {content}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} className={classes} disabled={disabled || loading}>
      {content}
    </button>
  );
}
