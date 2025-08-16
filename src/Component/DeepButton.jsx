import { useContext } from "react";
import { ThemeContext } from "../Context/ThemeContext";

export default function DeepButton() {
    const{theme, toggleTheme} = useContext(ThemeContext);

    const styles =
        theme === "light"
        ? { background: "#fff", color: "#111", border: "1px solid #ddd", padding: "8px 12px" }
        : { background: "#222", color: "#eee", border: "1px solid #444", padding: "8px 12px" };

    return(
        <div>
            <button onClick={toggleTheme} style={styles}>
                Theme is {theme.toUpperCase()} - Click to toggle
            </button>
        </div>
    )
}