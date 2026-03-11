import axios from "axios";
import { useState } from "react";

function Request() {

const [name,setName] = useState("");
const [issue,setIssue] = useState("");
const [location,setLocation] = useState("");

const submitRequest = async () => {

await axios.post("http://localhost:5000/api/requests/add",{
name,
issue,
location
});

alert("Request Submitted");

};

return(

<div>

<h2>Report Road Issue</h2>

<input
placeholder="Your Name"
onChange={(e)=>setName(e.target.value)}
/>

<input
placeholder="Issue"
onChange={(e)=>setIssue(e.target.value)}
/>

<input
placeholder="Location"
onChange={(e)=>setLocation(e.target.value)}
/>

<button onClick={submitRequest}>Submit</button>

</div>

);

}

export default Request;