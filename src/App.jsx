import './App.css'
import ItemListContainer from './components/ItemListContainer'
import NavBar from "./components/NavBar"

function App() {
  
  return (
    <>
      <NavBar />
      <ItemListContainer mensaje = 'Hola buenas a Todos'/>
      <ItemListContainer postdata = 'estuve 3 horas buscando un error y me falto poner que la funcion recibe props xd'/>
    </>
  )
}

export default App
