// useContext(ThemeContext) to read { theme, toggleTheme }

// Render a button: Theme: LIGHT or Theme: DARK

// On click → call toggleTheme()

// (Optional) Add a small <span> that says “Header sees: light/dark”
import { useContext } from "react";
import { ThemeContext } from "../Context/ThemeContext";
import { AuthContext } from "../context/AuthContext";

export default function Header() {
    const{theme, toggleTheme} = useContext(ThemeContext)
    const{user,logout} = useContext(AuthContext)

    return(
        <header style={{display: "flex", justifyContent : "space-between", gap : "10px", padding: 12}}>
            {/* <span>Header sees : {theme.toUpperCase()}</span><br/> */}
            <button onClick={toggleTheme}>Theme : {theme.toUpperCase()}</button>

            {user ? 
                (<>
                    <h4>Hi, {user.name}</h4>
                    <button onClick={logout}>LogOut</button>
                </>) : 
                (<>
                    <h4>Not logged In</h4>
                </>)
            }
        </header>
    );
}