import axios from "axios";

const configuredApiUrl = import.meta.env.VITE_API_URL?.trim();
const apiBaseUrl = /^https?:\/\//i.test(configuredApiUrl || "")
    ? configuredApiUrl
    : "https://teamsync-server-ofmy.onrender.com/api";

export const axiosInstance=axios.create({
    // Ignore relative production values such as `/api`, which would hit the frontend host.
    baseURL: apiBaseUrl,
    withCredentials:true,
})

axiosInstance.interceptors.response.use((response)=>response,async(error)=>{
        let originalReq=error.config;
        const authEndpoint = /\/auth\/(login|register|get-accessToken)(\?|$)/.test(originalReq?.url ?? "");

        if(error.response?.status===401 && originalReq && !originalReq._retry && !authEndpoint){
            originalReq._retry=true;
            try{
                await axiosInstance.get("/auth/get-accessToken");
                return axiosInstance(originalReq);
            }catch(err){
                return Promise.reject(err);
            }
        }
        return Promise.reject(error);   
});
