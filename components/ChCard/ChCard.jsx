import styles from "./styles.module.css";
import React from "react";

const Card = ({ money }) => {
  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <h2>DragonSlayer</h2>
        <img src="/assets/IMG/Character.webp" alt="YourCharacer" />
        <p>
          Coins: <img src="/assets/SVG/gp.svg" alt="GoldCurrency" />
          {money}
        </p>
      </div>
    </div>
  );
};

export default Card;
