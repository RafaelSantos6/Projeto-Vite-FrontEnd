import './App.css'
import logo from './assets/logo.png'
import Banner from './components/banner'
import CardEvento from './components/CardEvento'
import FormularioDeEvento from './components/FormularioDeEvento'

const temas = [
  { id: 1, nome: 'front-end' },
  { id: 2, nome: 'back-end' },
  { id: 3, nome: 'devOps' },
  { id: 4, nome: 'inteligência artificial' },
  { id: 5, nome: 'data-science' },
  { id: 6, nome: 'cloud' },
]

//hook 
const [eventos, setEventos] = useState([
  {
  capa: capa,
  tema: temas[0],
  data: new Date(),
  titulo: 'Evento de Front-end'
  }
])

function App() {
  return (
    <main>
      <header>
        <img src={logo} />
      </header>

    <Banner />

      <FormularioDeEvento temas={temas} />

<section className='container'>
  {temas.map(function(tema) {
    if (!EventSource.some(function(evento) {
      return evento.tema.id === tema.id
    })) {
      return null
    }
    return (
      <section key={tema.id}>
        <Tema tema={tema} />
        <div className='eventos'>
          {eventos.filter(function(evento) {
            return evento.tema.id = tema.id
          }).map(function(evento, indice) {
            return <CardEvento key={indice} evento={evento} />
          })}
        </div>
      </section>
    )
  })}
</section>
    </main>
  )
}

export default App
