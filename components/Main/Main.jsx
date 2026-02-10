import { useState, useEffect } from "react";
import { missionsData } from "../../assets/missions";

import ChCard from "../ChCard/ChCard";
import Missions from "../Missions/Missions";
import Powers from "../Powers/Powers";

const Main = () => {
  const [missions, setMissions] = useState(missionsData);
  const [money, setMoney] = useState(0);
  const [error, setError] = useState("");

  const [powers, setPowers] = useState({
    Melee: 10,
    Range: 10,
    Magic: 10,
  });

  const visibleMissions = missions.filter((m) => !m.isCompleted).slice(0, 5);

  const completeMission = (id) => {
    const mission = missions.find((m) => m.id === id);
    setMoney(money + mission.reward);
    const updatedMissions = missions.map((m) => {
      if (m.id === id) {
        return { ...m, isCompleted: true };
      }
      return m;
    });
    setMissions(updatedMissions);
  };

  const buyPower = (title, price) => {
    if (money < price) {
      setError("Not enough coins to buy this upgrade");
      return;
    }

    setMoney((prev) => prev - price);
    setPowers((prev) => ({
      ...prev,
      [title]: prev[title] + 1,
    }));

    setError("");
  };

  useEffect(() => {
    if (money >= 100) setError("");
  }, [money]);

  return (
    <div>
      <ChCard money={money} />

      <Missions missions={visibleMissions} onMissionClick={completeMission} />

      <Powers powers={powers} buyPower={buyPower} error={error} />
    </div>
  );
};

export default Main;
