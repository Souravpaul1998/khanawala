import { useEffect, useState } from "react";

const User = ({ name }) => {
    const [count, setcount] = useState(0);
    
    useEffect(() => {
        //API Call
       const timer = setInterval(() => {
        console.log("Namaste React OP")
       }, 1000);
        //console.log("useEffect");

        return () => {
            clearInterval(timer);
        };
    },[]);
    
    return (
        <div className="user-card">
            <h1>Count = {count}</h1>
            <button onClick={()=> {
                setcount(1);
            }}>Increase count</button>
            <h2>Name: {name}</h2>
            <h3>Location: Joka</h3>
            <h4>Contact: 6290160467</h4>
        </div>
    )
}

export default User;