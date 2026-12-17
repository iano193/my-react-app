import { useState } from "react";
function Button() {
    const[count, useCount]=useState(0);
    return(
        <div>
            <p>{count}</p>
            <button onClick={()=>useCount(count+1)}>Click me</button>
        </div>
    )
}
    export default Button;