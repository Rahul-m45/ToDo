import { useState, useEffect } from "react";


function Task(){
    const [task,setTask]= useState("") ;
    const [value,setValue]=useState([]);
    
    const [Des, setDes]=useState("");  
    


  const save= () => { 


    
    const sav=JSON.parse(localStorage.getItem('Task') ||"[]")
    if(task){
        
        const lst={id: Date.now(),Task:task, Des:Des}
            sav.push(lst)
            localStorage.setItem("Task",JSON.stringify(sav));
        
    }
  };

    return(
        <>
        <div>

            <div>   
                <h2>Task</h2><br />
                <input type="text"
                placeholder="Enter the task"
                value={task}
                onChange={(e) => setTask( e.target.value)}/>
            </div>
            <div>
                <br />
                <h2>Des</h2>

                <textarea 
                // task="Des" 
                // id="des" 
                placeholder="Enter The Description"
                value={Des}
                onChange={(b) => setDes(b.target.value)}>
                </textarea>
            </div>
            

            <br />
            <button onClick={save}>save and view </button>
            

     
        </div>


        </>
    );

}

export default Task;