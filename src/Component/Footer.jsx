import { useContext } from "react"
import { ThemeContext } from "../Context/ThemeContext"


export default function Footer() {
    const{theme, toggleTheme} = useContext(ThemeContext)
    return(
        <footer style={{padding : 16}}>
            <span>Footer Sees : {theme.toUpperCase()}</span> <br/>
            <button onClick={toggleTheme}>Theme is : {theme.toUpperCase()}</button>
        </footer>
    )
}