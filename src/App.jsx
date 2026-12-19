import Cabecalho from './Cabecalho'
import Rodape from './Rodape'
import CardLivro from './CardeLivro'
import './App.css'

function App() {

  return (
    <div className="app">
      <Cabecalho />
      <main className="lista-livros">
        <CardLivro titulo="Dom Casmurro" autor="Machado de Assis" ano={1899} />
        <CardLivro titulo="O Cortiço" autor="Aluísio Azevedo" ano={1890} />
        <CardLivro titulo="Capitães da Areia" autor="Jorge Amado" ano={1937} />
        <CardLivro titulo="Vidas Secas" autor="Graciliano Ramos" ano={1938} />
        <CardLivro titulo="A Hora da Estrela" autor="Clarice Lispector" ano={1977} />
      </main>
      <Rodape />
    </div>
  )
}

export default App