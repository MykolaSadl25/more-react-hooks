import ContactForm from './components/ContactForm.jsx'
import ContactList from './Components/ContactList'
import SearchBox from './Components/SearchBox'
import Timer from "./components/Timer.jsx"
import SecondPage from "./pages/SecondPage.jsx"
import {Routes,Route,Link} from "react-router-dom"
import { ContactProvider } from './context/ContactContext.jsx'
import './App.css'

function App() {
  return (
    <>
    <Link to={"second"}>перехід на іншу сторінку</Link>
    <Routes>
      <Route path="/second" element={<SecondPage/>}/>
<ContactProvider>
  <Timer></Timer>
  <h1>hello</h1>
  <ContactForm/>
  <SearchBox/>
  <ContactList/>
</ContactProvider>
</Routes>
</>
  )
}

export default App