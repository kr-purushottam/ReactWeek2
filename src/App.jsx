import { useContext } from 'react'
import { ThemeContext } from './Context/ThemeContext'
import './App.css'
import Layout from './Component/Layout'
import Header from './Component/Header'
import Footer from './Component/Footer'

function App() {
  return(  
    <>
      <Header/>
      <PageShell/>
      <Footer/>
    </>
  )
}


function PageShell() {
  const { theme } = useContext(ThemeContext);

  // const pageStyle =
  //   theme === "light"
  //     ? { background: "#f7f7f7", minHeight: "100vh", color: "#111" }
  //     : { background: "#121417", minHeight: "100vh", color: "#eee" };

  return (
    <div>
      <Layout />
    </div>
  );
}

export default App
