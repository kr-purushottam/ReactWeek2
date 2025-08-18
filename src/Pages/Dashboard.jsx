import { useContext } from "react"
import { AuthContext } from "../context/AuthContext"
import TodoList from "../Component/TodoList"

export default function Dashboard() {
    const{user} = useContext(AuthContext)

    if(user !== null) <p>Please Login to view the Dashboard</p>
    
    return(
        <div>
            Welcome Back, {user.name} !!!
            <TodoList/> 
        </div>
    )
}