import styles from "./styles.module.css";

const powersList = [
  { title: "Melee", price: 100 },
  { title: "Range", price: 100 },
  { title: "Magic", price: 100 },
];

const Powers = ({ powers, buyPower, error }) => {
  return (
    <div className={styles.container}>
      <h2>Combat tree</h2>

      {powersList.map((p) => (
        <div key={p.title} className={styles.power}>
          <span>
            {p.title} lvl {powers[p.title]} —{" "}
            <img src="/assets/SVG/gp.svg" alt="GoldCurrency" />
            {p.price}
          </span>
          <button onClick={() => buyPower(p.title, p.price)}>Buy</button>
        </div>
      ))}

      {error && <p className={styles.error}>{error}</p>}
    </div>
  );
};

export default Powers;
