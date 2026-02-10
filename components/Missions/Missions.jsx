import styles from "./styles.module.css";

const Missions = ({ missions, onMissionClick }) => {
  return (
    <div>
      <h2 className={styles.h2}>Quests</h2>

      <div className={styles.missionsWrapper}>
        {missions.map((m) => (
          <div
            key={m.id}
            className={styles.mission}
            onClick={() => onMissionClick(m.id)}
          >
            <span>{m.title}</span>
            <span>
              <img src="/assets/SVG/gp.svg" alt="GoldCurrency" />
              {m.reward}
            </span>
          </div>
        ))}
      </div>

      {missions.length === 0 && <p>No missions available</p>}
    </div>
  );
};

export default Missions;
