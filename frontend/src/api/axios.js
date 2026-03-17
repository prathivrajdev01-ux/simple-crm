import axios from "axios";
const api = axios.create({
    baseURL:"http://localhost/simple-crm/backend/api",
    headers:{"content-Type":"application/json",
},
}
)
export default api;