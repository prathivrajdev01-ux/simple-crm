import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Add_customer(){
    const [name,setName]=useState("");
    const[email,setEmail]=useState("");
    const[phone,setPhone]=useState("");
    const[status,setStatus]=useState("New");
    const[followUp,setFollowUp]=useState("");
    const[source,setSource]=useState("");
    const navigate=useNavigate();
    
    const handlesumbit= async (e)=>{
        e.preventDefault();
        try{
            const response=await fetch("http://localhost/simple-crm/backend/api/add_customer.php",{
                method:"POST",
                headers:{
                    "content-Type":"application/json"
                },
                body:JSON.stringify({
                    name:name,
                    email:email,
                    phone:phone,
                    status:status,
                    follow_up_date:followUp,
                    source:source
                })
            });
            const result=await response.text();
            if(result==="success"){
                alert("added successfully");
                setEmail("");
                setName("");
                setPhone("");
                setStatus("New");
                setFollowUp("");
                setSource("");

            }
            else{
                alert("error");
            }
        }
        catch(error){
            console.log("ERROR:",error);

        }
    }
    return(
        <div className="min-h-screen bg-gray-100 flex items-center justify-center ">
            <div className=" bg-white p-8 rounded-xl shadow-lg w-full max-w-md">
            <h1 className=" text-2xl font-bold text-gray-800 mb-6 text-center">Add customer</h1>
            <form className=" space-y-4" onSubmit={handlesumbit}>
            <input className=" w-full border p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500" type="text" value={name} placeholder="Name" onChange={(e)=>setName(e.target.value)} required />
            <input className=" w-full border p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500" type="email" value={email} placeholder="Email" onChange={(e)=>setEmail(e.target.value)} required />
            <input className=" w-full border p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500" type="text" value={phone} placeholder="Phone" onChange={(e)=>setPhone(e.target.value)} required/>
            <select className=" w-full border p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500" value={status} onChange={(e)=>setStatus(e.target.value)} required>
                <option value="New">New</option>
                <option value="In Process">In Process</option>
                <option value="Closed">Closed</option>
                </select>
            <select className=" w-full border p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500" value={source}onChange={(e)=>setSource(e.target.value)}required>
                <option value="">Select Source</option>
                <option value="Instagram">Instagram</option>
                <option value="Facebook">Facebook</option>
                <option value="Google">Google</option>
                <option value="Friend">Friend</option>
                <option value="Website">Website</option>
                <option value="Other">Other</option>
            </select>
            <input className=" w-full border p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500" type="date" value={followUp} placeholder="Date" onChange={(e)=>setFollowUp(e.target.value)} required />
            <button className=" w-full bg-purple-600 text-white py-2 rounded-lg hover:bg-purple-700 transition" type="submit">Add customer</button>
            <button  onClick={() => navigate("/dashboard")} className= " w-full mb-4 text-sm text-center  text-purple-600 hover:underline">
                ← Back to Dashboard
            </button>

            </form>
            </div>
        </div>
    );
}