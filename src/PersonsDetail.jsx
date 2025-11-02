import { useEffect, useState } from 'react'
import './person.css'
import Person from './Person'
export default function PersonsDetails(){
    const [person, setPerson] = useState([])
    useEffect(()=>{
        fetch('https://jsonplaceholder.typicode.com/users')
        .then(res => res.json())
        .then(data => setPerson(data))
    },[])
    return(
        <>
         <div className='box'>
             <h2>Member</h2>
             {person.map(p => <Person person={p}></Person>)}
         </div>
        </>
    )
}