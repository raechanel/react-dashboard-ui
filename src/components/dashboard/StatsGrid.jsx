import StatCard from "./StatCard";
import { statData } from "../../data/statData";

export default function StatsGrid() {
  return (
    <div style={{ display: "flex", gap: 16, padding: 15}}>
      {statData.map((stat, index) => {
        return (
          <StatCard
            key={index}
            label={stat.label}
            value={stat.value}
            subtext={stat.subtext}
          />
        );
      })}
    </div>
  );
}
