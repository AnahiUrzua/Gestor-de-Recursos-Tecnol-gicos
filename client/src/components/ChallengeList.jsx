import ChallengeCard from "./ChallengeCard";

function ChallengeList({ challenges }) {
  return (
    <section className="list">
      <h2>Retos registrados</h2>

      {challenges.length === 0 ? (
        <p>No hay retos registrados todavía.</p>
      ) : (
        challenges.map((challenge) => (
          <ChallengeCard key={challenge.id} challenge={challenge} />
        ))
      )}
    </section>
  );
}

export default ChallengeList;