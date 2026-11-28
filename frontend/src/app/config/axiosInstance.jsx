import axios from "axios";

export const axiosInstance=axios.create({
    // Keep API requests same-origin in development; Vite proxies /api to the local backend.
    baseURL:"/api",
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
