export default function Card({ name, type, attack, onDelete }) {
  return (
    <li className="card">
      <h3>{name}</h3>
      <p>Tipo: {type}</p>
      <p>Ataque: {attack}</p>
      <button onClick={onDelete}>Apagar</button>
    </li>
  );
}
