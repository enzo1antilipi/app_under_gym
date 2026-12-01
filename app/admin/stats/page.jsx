import StatsSummary from "../../../components/admin/estadisticas/StatsSummary";

const stats = {
  totalVotes: 5,
  average: 9,
  topTeacher: 4,
  mostVotedTeacher: 3,
};

export default function StatsPage() {
  return (
    <>
      <h1>Estadísticas</h1>
      <StatsSummary stats={stats} />
    </>
  );
}