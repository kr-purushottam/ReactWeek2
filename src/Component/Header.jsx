// useContext(ThemeContext) to read { theme, toggleTheme }

// Render a button: Theme: LIGHT or Theme: DARK

// On click → call toggleTheme()

// (Optional) Add a small <span> that says “Header sees: light/dark”
import { useContext } from "react";
import { ThemeContext } from "../Context/ThemeContext";

export default function Header() {
    const{theme, toggleTheme} = useContext(ThemeContext)

    return(
        <div style={{ padding: 12 }}>
            <span>Header sees : {theme.toUpperCase()}</span><br/>
            <button onClick={toggleTheme}>Theme : {theme.toUpperCase()}</button>
        </div>
    )
}