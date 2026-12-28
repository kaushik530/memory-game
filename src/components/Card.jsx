function Card({ onClick, id, image, name }) {
  return (
    <div onClick={() => onClick(id)} key={id} className="card">
      <img src={image} />
      <h3>{name}</h3>
    </div>
  );
}
export default Card;
