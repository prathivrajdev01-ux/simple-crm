import { useEffect, useState } from "react";
import { Bar } from "react-chartjs-2";
import {
Chart as ChartJS,
CategoryScale,
LinearScale,
BarElement,
Title,
Tooltip,
Legend
} from "chart.js";

ChartJS.register(
CategoryScale,
LinearScale,
BarElement,
Title,
Tooltip,
Legend
);

function sourceChart(){

const [data,setData] = useState([]);

useEffect(()=>{

fetch("http://localhost/simple-crm/backend/api/lead_by_source.php")
.then(res=>res.json())
.then(res=>setData(res));

},[]);

const chartData = {
labels: data.map(item => item.source),
datasets:[
{
label:"Leads",
data:data.map(item=>item.total),
backgroundColor: [
"#8B5CF6", // Purple
"#22C55E", // Green
"#F59E0B", // Yellow
"#EF4444", // Red
"#3B82F6", // Blue
]
}
]
};

return <Bar data={chartData} />

}

export default sourceChart;
