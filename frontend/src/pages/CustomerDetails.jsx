import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom"

export default function CustomerDetails(){
    const {id}=useParams();
    const[customer,setCustomer]=useState({});
    const [notes,setNotes]=useState([]);
    const[note,setNote]=useState("");
    const navigate= useNavigate();

    useEffect(()=>{
        async function getCustomer(){
            const response= await fetch(`http://localhost/simple-crm/backend/api/get_customer_detail_id.php?id=${id}`);
            const data=await response.json();
            setCustomer(data);
        }
        getCustomer();
        getNotes();
    },[id]);
        async function getNotes(){
            const response = await fetch(`http://localhost/simple-crm/backend/api/get_note.php?customer_id=${id}`);
            const data = await response.json();
            setNotes(data);
        }

    const addNote= async ()=>{
        if(!note.trim()){
        alert("Enter note");
        return;
    }
        const response = await fetch("http://localhost/simple-crm/backend/api/add_note.php",{
            method:"POST",
            headers:{
                "Content-Type":"application/json"
            },
            body:JSON.stringify({
                customer_id:id,
                note:note
            })
        });
        const data= await response.text();
        if(data==="success"){
            setNote("");
            getNotes();
        }
    };
    return(
        <div className="min-h-screen bg-gray-100 p-10">
            <h1 className="text-3xl font-bold text-gray-800 mb-6">Customer Details</h1>
            <div className=" bg-white p-6 rounded-xl shadow mb-8">
            <p className=" mb-2 "><span className=" font-semibold">Name:</span>{customer.name}</p>
            <p className=" mb-2"><span className=" font-semibold">Email: </span>{customer.email}</p>
            <p className=" mb-2"><span className=" font-semibold">Phone: </span>{customer.phone}</p>
            <p className=" mb-2"><span className=" font-semibold">Status: </span>{customer.status}</p>
            <p className=" mb-2"><span className=" font-semibold">Follow up: </span>{customer.follow_up_date}</p>
            </div>
            <div className=" bg-white p-6 rounded-xl shadow ">
            <h2 className=" text-xl font-semibold m-4">Notes</h2>
            <textarea className="w-full border p-3 rounded-lg mb-4 focus:outline-none focus:ring-2 focus:ring-purple-500" value={note}onChange={(e)=>setNote(e.target.value)}/>
                <button className=" bg-purple-600 text-white px-5 py-2 rounded-lg hover:bg-purple-700 transition " onClick={addNote}>Add Note</button>
                <div className="mt-6 space-y-4">
                {notes.map(n=>(<div key={n.id} className=" border rounded-lg p-4 bg-gray-50">
                    <p className="text-gray-700">{n.note}</p>
                    <p className=" text-sm text-gray-500 mt-1">{n.created_at}</p>
                </div>
                ))}
                </div>
                </div>
            <button className=" mt-6 bg-gray-600 text-white px-5 py-2 rounded-lg hover:bg-gray-700" onClick={()=>navigate(-1)}>Back</button>
        </div>
    )
}