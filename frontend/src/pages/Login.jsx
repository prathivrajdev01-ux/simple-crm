import { useState } from "react"
import {useNavigate} from "react-router-dom"


export default function Login(){
    const [email,setEmail]=useState("");
    const [password,setPassword]=useState("");

    const navigate=useNavigate();

    const handleLogin=async (e) => {

        e.preventDefault()
        try{
        const response=await fetch("http://localhost/simple-crm/backend/api/login.php",{
            method:"POST",
            headers:{
                "Content-Type":"application/json"
            },
            body:JSON.stringify({
                email:email,
                password:password
            })
        })
        const result = await response.text();
        console.log(result);
        if(result ==="success"){
            localStorage.setItem("isLoggedIn","true");
            navigate("/dashboard")
        }
        else{

            alert("Invalid")
        }
        }
        catch(error)
        {
            console.error();
        }
    }
    return(
        <div className=" flex items-center justify-center h-screen bg-gradient-to-r from-purple-500 to-indigo-600">
            <form onSubmit={handleLogin} className="bg-white p-8 rounded-xl shadow-xl w-96">
                <h1 className=" text-3xl font-bold mb-6 text-center">CRM LOGIN</h1>
                <input type="email" placeholder="Email" value={email}
                 className="w-full mb-4 p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500" onChange={(e)=>setEmail(e.target.value)} />
                <input type="password" placeholder="Password" value={password}
                 className="w-full mb-4 p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500" onChange={(e)=>setPassword(e.target.value)} />

                <button className="bg-purple-600 w-full py-4 text-white rounded-lg hover:bg-purple-700">
                    Submit
                </button>

            </form>
        </div>
    )
}