import React from 'react'
import { NavLink, Outlet } from 'react-router-dom'

export default function Admin() {
    return (
        <div>
            <h1>trang Admin</h1>
            <NavLink to={"/admin/product"}>quan ly san pham</NavLink>
            <NavLink to={"/admin/user"}>quan ly nguoi dung</NavLink>
            <NavLink to={"/admin/oder"}>quan ly hoa don</NavLink>

            <Outlet></Outlet>
        </div>
    )
}
