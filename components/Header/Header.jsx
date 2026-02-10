import React, { useState } from "react";
import styles from "./styles.module.css";

const Header = () => {
  const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);

  const links = (
    <ul>
      <li>
        <a href="">Shop</a>
      </li>
      <li>
        <a href="">Map</a>
      </li>
      <li>
        <a href="">Arena</a>
      </li>
      <li>
        <a href="">Dungeons</a>
      </li>
      <li>
        <a href="">Character</a>
      </li>
    </ul>
  );

  return (
    <>
      <header className={styles.header}>
        <div className={styles.logo}>
          <span>Dragon</span>Quest
        </div>

        <nav className={styles.navList}>{links}</nav>

        <button
          className={styles.burgerBtn}
          onClick={() => {
            setMobileMenuOpen(!isMobileMenuOpen);
          }}
        >
          <img src="/assets/SVG/burger.svg" alt="Menu" />
        </button>
      </header>

      <div
        className={`${styles.overlay} ${isMobileMenuOpen ? styles.overlayPosition : styles.overlayPositionHidden}`}
      >
        <nav className={styles.mobileNav}>{links}</nav>
      </div>
    </>
  );
};
export default Header;
