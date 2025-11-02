import { useEffect, useState } from "react"

export default function Users(){
     const [user, setUser] = useState([])
     useEffect(()=>{
        fetch('https://jsonplaceholder.typicode.com/users')
        .then(res => res.json())
        .then(data => setUser(data))
     } ,[])
    
    return(
        <>
         <h1>hi </h1>
         <h1>user: {user.length}</h1>
         </>
    )
}