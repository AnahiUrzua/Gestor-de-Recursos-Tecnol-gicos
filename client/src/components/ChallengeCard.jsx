import DifficultyBadge from "./DifficultyBadge";

function ChallengeCard({ challenge }) {
  return (
    <div className="card">
      <div className="card-header">
        <h3>{challenge.nombre}</h3>
        <DifficultyBadge dificultad={challenge.dificultad} />
      </div>

      <p><strong>Contexto:</strong> {challenge.contexto}</p>
      <p><strong>Solución propuesta:</strong> {challenge.solucion}</p>
      <p><strong>Tecnología:</strong> {challenge.tecnologia}</p>
      <p><strong>Fecha límite:</strong> {challenge.fecha}</p>
      <p><strong>Estado:</strong> {challenge.estado}</p>
    </div>
  );
}

export default ChallengeCard;