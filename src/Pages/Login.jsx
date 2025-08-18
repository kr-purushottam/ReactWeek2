// If user exists → show welcome + Logout.
// If user is null → show the login form.


import { useContext, useState } from "react"
import { AuthContext } from "../context/AuthContext"

export default function Login() {
    const{user, login, logout, loading, error} = useContext(AuthContext)
    const[name, setName] = useState("");

    if(user) {
        return(
            <div>
                <h3>Welcome Back !!! {user.name} 🐥🥳</h3>
                <button onClick={logout}>Logout</button>
            </div>
        )
    }

    function handleSubmit(event) {
        event.preventDefault();
        if(!name.trim()) return
        login(name.trim())
        setName("");
    }

    return(
        <form onSubmit={handleSubmit} style={{display:"flex", gap : "10px", justifyContent: "center"}}>
            <input
                name="name"
                type="text"
                placeholder="Enter Yout name"
                value={name}
                onChange={(event) => setName(event.target.value)}
            />

            <button type="submit" disabled={!name.trim()}>
            Login
            </button> <br/>

            {loading && <div>Loading....</div>}
            {error && <small style={{color:'tomato'}}>{error}</small>}
        </form>
    ) 
}



