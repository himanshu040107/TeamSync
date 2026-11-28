import React from 'react'
import { Outlet } from 'react-router'
import { useSelector } from 'react-redux'
import { Navigate } from 'react-router';
import LoadingScreen from '../../shared/ui/LoadingScreen.jsx';
const ProtectedRoute = () => {
    let {employee,isLoading} = useSelector(store => store .auth)
    if(isLoading){
        return <LoadingScreen fullScreen label="Preparing your workspace..." />
    }
    if(!employee){
        return <Navigate to="/" />
    }
  return <Outlet/>
}

export default ProtectedRoute
