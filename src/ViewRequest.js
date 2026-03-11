import {useEffect,useState} from "react";
import axios from "axios";

function ViewRequests(){

const [requests,setRequests] = useState([]);

useEffect(()=>{

fetchRequests();

},[]);

const fetchRequests = async ()=>{

const res = await axios.get("http://localhost:5000/api/requests");

setRequests(res.data);

};

return(

<div>

<h2>Submitted Requests</h2>

{requests.map((r,index)=>(

<div key={index}>

<p>Name: {r.name}</p>
<p>Issue: {r.issue}</p>
<p>Location: {r.location}</p>

<hr/>

</div>

))}

</div>

);

}

export default ViewRequests;