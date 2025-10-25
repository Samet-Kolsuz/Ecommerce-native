import axios from "axios";


const api =axios.create({
    baseURL: 'https://dummyjson.com',
    timeout: 5000,
    timeoutErrorMessage: 'Request timed out',
})

export default api;