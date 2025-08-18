import { createContext, useContext, useEffect, useRef, useState } from "react";

export const AuthContext = createContext(null);

export function AuthProvider({children}) {

    const[user, setUser] = useState(null);
    const[loading, setLoading] = useState(false)
    const[error, setError] = useState("")
    const[hydrating, setHydrating] = useState(true);  

    const acRef = useRef(null)
    const AUTH_KEY = "auth-user"

    useEffect(() => {
        if(typeof window === "undefined") {
            setHydrating(false);
            return;
        }

        try{
            const raw = window.localStorage.getItem(AUTH_KEY); //might be null
            if(!raw) {
                setHydrating(false) 
                return;
            }
            const parsed = JSON.parse(raw)  //may corrupt
            if(parsed && parsed.id && parsed.name) {
                setUser(parsed)
            }
            
        }
        catch {
            // Corrupt JSON — clean it up so the app doesn’t crash next time
            window.localStorage.removeItem(AUTH_KEY);
        }
        setHydrating(false) 
    },[])

    function login(userName) {
        const name = String(userName).trim();
        if(!name) {
            setError("Please enter a name");
            return;
        }

        //cancel previous
        if(acRef.current) acRef.current.abort();
        const ac = new AbortController();
        acRef.current = ac;

        setLoading(true);
        setError("");

        const id = setTimeout(() => {
            if(ac.signal.aborted) return;

            if(name.length < 2) {
                setError("Name must be at least 2 characters");
                setLoading(false);
                acRef.current = null;
                return;
            }

            setUser({id : "u1", name})
            setLoading(false);
            acRef.current = null;
        },2000);
        ac.signal.addEventListener("abort", () => clearTimeout(id));
    }

    useEffect(() => {
        if(typeof window === "undefined") return

        if(user) {
            window.localStorage.setItem(AUTH_KEY, JSON.stringify(user))
        }
        else{
            window.localStorage.removeItem(AUTH_KEY)
        }
    },[user])

    function logout() {
        setUser(null)
    }

    const value = {user, login, logout, loading, error, hydrating}

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}