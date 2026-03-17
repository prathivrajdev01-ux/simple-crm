import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import SourceChart from "../components/sourceChart";


export default function Dashboard(){
    const navigate = useNavigate();
    const [stats,setStats]=useState({});
    const [followUps,setFollowUps]=useState([]);
    const [upcomingFollowups,setUpcomingFollowups]=useState([]);
    useEffect(()=>{
        const login=localStorage.getItem("isLoggedIn");
        if(!login){
            navigate("/");
        }
    },[]);

    useEffect(()=>{
        async function getStats(){
            try{
                const response= await fetch("http://localhost/simple-crm/backend/api/dashboard_stats.php");
                const data= await response.json();
                setStats(data);
            }
            catch(error){
                console.log("Error:",error);
            }
        }
        getStats();
    },[]);

    useEffect(()=>{
        async function getFollowups(){
            try{
                const response= await fetch("http://localhost/simple-crm/backend/api/today_followups.php");
                const data=await response.json();
                setFollowUps(data);
            }
            catch(error){
                console.log("Error: ",error);
            }
        }
        getFollowups();
    },[]);

    useEffect(()=>{
        async function getUpcoming(){
            try{
                const response = await fetch("http://localhost/simple-crm/backend/api/upcoming_followup.php");
                const data = await response.json();
                setUpcomingFollowups(data);
            }
        catch(error){
            console.log("Error:",error);
        }
    }

    getUpcoming();
},[]);


    const logout=()=>{
        localStorage.removeItem("isLoggedIn");
        navigate("/");
    }

    return(
        <div className="p-10 bg-gray-100 min-h-screen">
            <h1 className="text-4xl font-bold mb-8 text-gray-800 ">Dashboard</h1>
               <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
                <div className="bg-white p-6 rounded-xl shadow"><h3>Total Customer</h3>
                <p className="text-3xl font-bold text-purple-600 text-center mt-2">{stats.total}</p>
                </div>
                <div className="bg-white p-6 rounded-xl shadow"><h3>New Lead</h3>
                <p className="text-3xl font-bold text-green-600 text-center mt-2">{stats.new}</p>
                </div>
                <div className="bg-white p-6 rounded-xl shadow"><h3>In Process</h3>
                <p className="text-3xl font-bold text-yellow-500 text-center mt-2">{stats.process}</p>
                </div>
                <div className="bg-white p-6 rounded-xl shadow"><h3>Closed</h3>
                <p className="text-3xl font-bold text-red-500 text-center mt-2">{stats.closed}</p>
                </div>
            </div>
            <div className="bg-white p-6 rounded-xl shadow mb-10">
                <h2 className="text-xl font-semibold mb-4 text-gray-700">Leads by Source</h2>
                <div className="w-[500px]"><SourceChart /></div>
            </div>
            <div className="bg-white p-6 rounded-xl shadow mb-10 w-full">
                <h2 className="text-xl font-semibold mb-4 text-gray-700">Today's Followups</h2>
                {followUps.length === 0 ? (<p className="text-gray-500">No followups today</p>) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">{followUps.map((c)=>(
                    <div key={c.id} className="border rounded-lg p-4 shadow hover:shadow-md hover:bg-gray-50">
                        <p><span className="font-semibold">Name:</span> {c.name}</p>
                        <p><span className="font-semibold">Phone:</span> {c.phone}</p>
                        <p><span className="font-semibold">Status:</span> {c.status}</p>
                    </div>
                ))}
                </div>
            )}
            </div>
            <div className="bg-white p-6 rounded-xl shadow mb-10 w-full">
                <h2 className="text-xl font-semibold mb-4 text-gray-700">Upcoming Followups</h2>
                {upcomingFollowups.length === 0 ? (<p className="text-gray-500">No upcoming followups</p>) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">{upcomingFollowups.map((c)=>(
                    <div key={c.id} className="border rounded-lg p-4 shadow hover:shadow-md hover:bg-gray-50">
                        <p><span className="font-semibold">Name:</span> {c.name}</p>
                        <p><span className="font-semibold">Phone:</span> {c.phone}</p>
                        <p><span className="font-semibold">Date:</span> {c.follow_up_date}</p>
                        <p><span className="font-semibold">Status:</span> {c.status}</p>
                    </div>
                ))}
            </div>
        )}
        </div>

                <div className="flex justify-center gap-8">
                    <Link to="/customer"className="bg-purple-600 text-white px-5 py-2 rounded-lg hover:bg-purple-700 transition">
                    Customers</Link>
                    <Link to="/add_customer"className="bg-green-600 text-white px-5 py-2 rounded-lg hover:bg-green-700 transition">
                    Add Customer</Link>
                    <button onClick={logout}className="bg-red-500 text-white px-5 py-2 rounded-lg hover:bg-red-600 transition">
                        Logout
                    </button>
                    </div>
        </div>
    )
}