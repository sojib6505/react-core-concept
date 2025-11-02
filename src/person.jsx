export default function Person({person}){
        const {name, email} = person
    return(
        <>
         <div className="box">
            <h3>Name:{name}</h3>
            <h6>Email:{email}</h6>
         </div>
        </>
    )
}