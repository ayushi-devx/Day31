import { useContext } from "react";
import { Addcontext, Datacontext } from "../App";

function Grandchild(){
    const {data,setdata}=useContext(Datacontext);
    const add=useContext(Addcontext);
    
    return(
        <div style={{color:data.color}}>
            <h3>{data.course}</h3>
            <h3>{data.location}</h3>
            <h3>{add}</h3>
            <button onClick={()=>setdata({...data,color:"lightpink"})}>change</button>

        </div>
    )
}
export default Grandchild;