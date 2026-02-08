import './App.css'
import Navbar from './Components/Navbar'
import Manager from './Components/Manager'
import Footer from './Components/Footer'
function App() {


  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <div className="flex-grow [background:radial-gradient(125%_125%_at_50%_10%,#000_40%,#63e_100%)]">
        <Manager />
      </div>

      <Footer />
    </div>
  )
}

export default App
