function DifficultyBadge({ dificultad }) {
  return <span className={`badge ${dificultad.toLowerCase()}`}>{dificultad}</span>;
}

export default DifficultyBadge;