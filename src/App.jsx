import { useContext } from 'react'
import { ThemeContext } from './Context/ThemeContext'
import './App.css'
import Layout from './Component/Layout'
import Header from './Component/Header'
import Footer from './Component/Footer'
import Login from './Pages/Login'
import Dashboard from './Pages/Dashboard'
import { AuthContext } from './context/AuthContext'

function App() {
  return(  
    <div style={{height : "100vh", width : "100vw", overflow : "hidden", display: "flex", flexDirection : "column", justifyContent : "space-between"}}>
      <Header/>
      <PageShell/>
      <Footer/>
    </div>
  )
}


function PageShell() {
  const { user, hydrating } = useContext(AuthContext);


  // console.log("Hydrating is : " , hydrating)
  if (hydrating) {
    return <div style={{ padding: 16 }}>Loading account…</div>;
  }

  // const pageStyle =
  //   theme === "light"
  //     ? { background: "#f7f7f7", minHeight: "100vh", color: "#111" }
  //     : { background: "#121417", minHeight: "100vh", color: "#eee" };

  
  return (
    <div>
      {/* <Layout /> */}
      {user ? <Dashboard/> : <Login/>}
    </div>
  );
}

export default App
