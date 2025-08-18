import { createContext, useEffect, useState } from "react";

export const ThemeContext = createContext(null);
const THEME_KEY = "app-theme";

export function ThemeProvider({children}) {
    const[theme, setTheme] = useState("light")

    
    useEffect(() => {
        if(typeof window === "undefined") return
        const saved = window.localStorage.getItem(THEME_KEY);
        if(saved == "light" || saved == "dark") {
            setTheme(saved)
        }
    },[])

    useEffect(() => {
        document.body.style.minHeight = "100vh"
        if(theme === "light") {
            document.body.style.backgroundColor = "#f7f7f7"
            document.body.style.color = "#111"
        }
        else {
            document.body.style.backgroundColor = "#111"
            document.body.style.color = "#f7f7f7"
        }
    },[theme])

    useEffect(() => {
        if(typeof window === "undefined") return
        window.localStorage.setItem(THEME_KEY, theme);
    },[theme])

    

    function toggleTheme() {
        setTheme((t) => t === "light" ? "dark" : "light")
    }

    const value = {theme, toggleTheme}

    return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}


// checks typeof window !== "undefined"

// reads window.localStorage.getItem("app-theme")

// if value is "light" or "dark", call setTheme(value)


// In a second useEffect (separate from the body-color effect), whenever theme changes:

// guard with typeof window !== "undefined"

// Why: remember the user’s choice for next visit.