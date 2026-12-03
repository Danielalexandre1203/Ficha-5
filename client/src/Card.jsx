export default function Card({ name, type, attack }) {
  return (
    <li className="card">
      <h3>{name}</h3>
      <p>Tipo: {type}</p>
      <p>Ataque: {attack}</p>
    </li>
  );
}
