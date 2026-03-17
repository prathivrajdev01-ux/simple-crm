import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Customer(){
    const[customers,setCustomer]=useState([]);
    const[editId,setEditId]=useState(null);
    const[search,setSearch]=useState("");
    const[sort,setSort]=useState("name");
    const [statusFilter,setStatusFilter] = useState("All");
    const navigate =useNavigate();
    useEffect(()=>{
        async function getcustomer(){
            try{
                const response=await fetch("http://localhost/simple-crm/backend/api/get_customer.php");
                const data =await response.json();
                setCustomer(data);
            }
            catch(error){
                console.log("Error:",error);
            }    
        }
        getcustomer();
        },[])

// customer delete section

    const deleteCustomer = async (id)=>{
        const confirmdelete=window.confirm("Delete this customer");
        if(!confirmdelete)return;
        const response=await fetch("http://localhost/simple-crm/backend/api/delete_customer.php",{
            method:"POST",
            headers:{
                "content-Type":"application/json"
            },
            body:JSON.stringify({id})
        });
        const result=await response.text();
        if(result==="success"){
            alert("Customer deleted");

            setCustomer(customers.filter(c=>c.id !== id));
        }
    };

// customers update section

     const updateCustomer =async (custormer)=>{
        const response =await fetch("http://localhost/simple-crm/backend/api/update_customer.php",{
            method:"POST",
            headers:{
                "content-Type":"application/json"
            },
            body:JSON.stringify(custormer)
        });
        const result=await response.text();

        if(result === "success"){
            alert("updated successfully");
            setEditId(null);
        }
        else{
            alert("update failed");
        }   
     }

    const filteredCustomers = customers.filter(c =>(
        c.name.toLowerCase().includes(search.toLowerCase()) ||
        c.email.toLowerCase().includes(search.toLowerCase()) ||
        c.phone.includes(search)))
        .filter(c =>statusFilter === "All" ||c.status.toLowerCase() === statusFilter.toLowerCase())
        .sort((a,b)=>{if(sort === "name"){
            return a.name.localeCompare(b.name)
        }
        if(sort === "date"){
            return new Date(a.follow_up_date) - new Date(b.follow_up_date)
        }
        return 0
    });
    const exportCustomers = () => {
    window.open("http://localhost/simple-crm/backend/api/export_customers.php");
};


    return(
        <div className="min-h-screen bg-gray-100 p-10">
            <h1 className="text-3xl font-bold mb-6 text-gray-800">CUSTOMERS</h1>
            <input type="text" value={search} placeholder="search customer..." onChange={(e)=>{setSearch(e.target.value)}}
            className="mb-6 w-full md:w-96 p-2 border rounded-lg focus: outline-none focus: ring-2 focus:ring-purple-500 transition" />
            <div className="flex gap-4 mb-4">
                <select value={sort} onChange={(e)=>setSort(e.target.value)}className="border p-2 rounded">
                    <option value="name">Sort by Name</option>
                    <option value="date">Sort by Followup Date</option>
                </select>
                <select value={statusFilter} onChange={(e)=>setStatusFilter(e.target.value)}className="border p-2 rounded">
                    <option value="All">All Status</option>
                    <option value="New">New</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Closed">Closed</option>
                </select>
            </div>
            <div className=" flex">
            <button onClick={() => navigate("/dashboard")}className="mb-4 bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600">
                ← Back to Dashboard
                </button>
                <button onClick={exportCustomers} className="bg-green-600 text-white px-4 py-2 mb-4 ml-5 rounded hover:bg-green-700">
                    Export Customers
                </button>
            </div>
            <div className=" overflow-x-auto bg-white rounded-xl shadow">
            <table className="w-full text-left">
                <thead className=" bg-purple-600 text-white">
                    <tr>
                        <th className=" p-3">NAME</th>
                        <th className=" p-3">EMAIL</th>
                        <th className=" p-3">PHONE</th>
                        <th className=" p-3">SOURCE</th>
                        <th className=" p-3">STATUS</th>
                        <th className=" p-3">DATE</th>
                        <th className=" p-3">VIEW</th>
                        <th className=" p-3">ACTION</th>
                    </tr>
                </thead>
                <tbody>
                    {filteredCustomers.map(c=>(
                        <tr key={c.id} className=" border-b hover: bg-gray-50">
                            <td className=" p-3">
                                {editId === c.id ? (<input className="border p-1 rounded w-full" value={c.name}onChange={(e)=>{setCustomer(customers.map(cu =>
                                cu.id === c.id ? {...cu,name:e.target.value} : cu));}}/>) : (c.name)}
                                </td>
                            <td className=" p-3">{editId === c.id ? (<input className="border p-1 rounded w-full" value={c.email}onChange={(e)=>{setCustomer(customers.map(cu =>
                                cu.id === c.id ? {...cu,email:e.target.value} : cu));}}/>) : (c.email)}
                                </td>
                            <td className=" p-3">{editId === c.id ? (<input className="border p-1 rounded w-full" value={c.phone}onChange={(e)=>{setCustomer(customers.map(cu =>
                            cu.id === c.id ? {...cu,phone:e.target.value} : cu));}}/>) : (c.phone)}
                            </td>
                            <td className="p-3">{editId === c.id ? (<select className="border p-1 rounded" value={c.source || ""}onChange={(e)=>{setCustomer(customers.map(cu =>
                            cu.id === c.id ? {...cu,source:e.target.value} : cu))}}>
                                <option value="">Select</option>
                                <option value="Instagram">Instagram</option>
                                <option value="Facebook">Facebook</option>
                                <option value="Google">Google</option>
                                <option value="Friend">Friend</option>
                                <option value="Website">Website</option>
                                <option value="Other">Other</option>
                                </select>) : (c.source)}
                            </td>
                            <td className=" p-3">{editId === c.id ? (<select className=" border p-1 rounded " value={c.status}onChange={(e)=>{setCustomer(customers.map(cu =>
                            cu.id === c.id ? {...cu,status:e.target.value} : cu));}}>
                                <option value="New">New</option>
                                <option value="In Progress">In Progress</option>
                                <option value="Closed">Closed</option>
                                </select>) : (c.status)}
                                </td>
                                <td className=" p-3">{editId === c.id ? (<input className="border p-1 rounded " type="date" value={c.follow_up_date || ""}onChange={(e)=>{setCustomer(customers.map(cu =>
                                cu.id === c.id ? {...cu,follow_up_date:e.target.value} : cu));}}/>) : (c.follow_up_date)}
                                </td>
                                <td className=" p-3"><button className=" bg-indigo-500 text-white px-3 py-1 rounded hover:bg-indigo-600" onClick={()=>navigate(`/customer/${c.id}`)}>view</button></td>
                           <td className=" p-3 space-x-2">{editId === c.id ? (<>
                           <button className=" bg-green-500 text-white px-3 py-1 rounded hover:bg-green-600" onClick={()=>updateCustomer(c)}>Update</button>
                           <button className=" bg-gray-400 text-white px-3 py-1 rounded  hover:bg-gray-500" onClick={()=>setEditId(null)}>Cancel</button></>) : (<>
                           <button className=" bg-yellow-500 text-white px-3 py-1 rounded hover:bg-yellow-600" onClick={()=>setEditId(c.id)}>Edit</button>
                           <button className=" bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600" onClick={()=>deleteCustomer(c.id)}>Delete</button></>)}
                           </td>
                        </tr> 
                    ))}
                </tbody>
            </table>
            </div>
        </div>
    );
    
}