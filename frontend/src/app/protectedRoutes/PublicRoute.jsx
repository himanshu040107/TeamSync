import React from 'react'
import { useSelector } from 'react-redux';
import { Navigate, Outlet } from 'react-router'
import LoadingScreen from '../../shared/ui/LoadingScreen.jsx';

const PublicRoute = () => {
    let {employee,isLoading}=useSelector(store=>store.auth);
    if(isLoading) {
        return <LoadingScreen fullScreen label="Loading Team Sync..." />
    }
    if(employee && !isLoading){
        return <Navigate to="/home" />
    }
    return <Outlet/>
}

export default PublicRoute
