import React from 'react'
import { useSelector } from 'react-redux'
import { Navigate, Outlet } from 'react-router'

const RoleBasedRoute = ({allowedRoles}) => {
    let {employee}=useSelector((state)=>state.auth);
    const roles = Array.isArray(allowedRoles) ? allowedRoles : [allowedRoles];
    const currentRole = typeof employee?.role === "string"
        ? employee.role.toLowerCase()
        : "";
    if(!roles.some((role) => typeof role === "string" && role.toLowerCase() === currentRole)){
        return <Navigate to={"/unauthorized"}/>
    }
  return <Outlet />
}

export default RoleBasedRoute
