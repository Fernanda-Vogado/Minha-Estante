function CardLivro({ titulo, autor, ano }) {
  return (
    <div className="card-livro">
      <h3>{titulo}</h3>
      <p>{autor}</p>
      <p>{ano}</p>
    </div>
  )
}

export default CardLivro