import { createContext, useEffect, useState } from "react";

export const ThemeContext = createContext(null);

export function ThemeProvider({children}) {
    const[theme, setTheme] = useState("light")

    useEffect(() => {
        if(typeof window !== "undefined") {
            let currentTheme = JSON.parse(window.localStorage.getItem("app-theme"))
            setTheme(currentTheme);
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

        if(typeof window !== "undefined")
        window.localStorage.setItem("app-theme", JSON.stringify(theme))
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