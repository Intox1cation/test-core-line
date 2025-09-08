'use client';

import styles from './styles.module.scss';

export const FooterIndex = () => {
  return (
    <footer className={styles['footer']}>
      <div className="container">
        <div className={styles['footer-inner']}>
          <nav className={styles['footer-nav']}>
            <a href="#">Log In</a>
            <a href="#">About Us</a>
            <a href="#">Publishers</a>
            <a href="#">Sitemap</a>
          </nav>

          <div className={styles['powered']}>
            <span>Powered by</span>
            <a
              href="https://newsapi.org"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                className={styles['powered-image']}
                src="./footer-image.jpg"
                alt=""
              />
            </a>
          </div>

          <span>© 2023 Besider. Inspired by Insider</span>
        </div>
      </div>
    </footer>
  );
};
