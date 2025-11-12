import React from 'react'
import Login from '../pages/auth-pages/Login'
import { BrowserRouter as Router, Routes, Route, Outlet, Navigate } from 'react-router-dom';
import Register from '../pages/auth-pages/Register';
import DashBoardLayout from '../pages/dashboard-pages/DashBoardLayout';
import Home from '../pages/dashboard-pages/Home';
import Dashboard from '../pages/dashboard-pages/Dashboard';
import ImportEmployee from '../pages/dashboard-pages/master pages/ImportEmployee';
import EmployeeTransfer from '../pages/dashboard-pages/master pages/EmployeeTransfer';
import AddEmploye from '../pages/dashboard-pages/master pages/AddEmploye';
import EditEmploye from '../pages/dashboard-pages/master pages/EditEmploye';

const authPages = [{
    id: 1,
    path: "/login",
    element: <Login />
}, {
    id: 2,
    path: "register",
    element: <Register />
}]

const dashboardPages = [{
    id: 4,
    path: "/",
    element: <Home />
}, {
    id: 5,
    path: "dashboardpage",
    element: <Dashboard />
},{
    id: 6,
    path: "import",
    element: <ImportEmployee />
},{
    id: 7,
    path: "transfer",
    element: <EmployeeTransfer />
},{
    id: 8,
    path: "add",
    element: <AddEmploye />
}
,{
    id: 9,
    path: "edit",
    element: <EditEmploye />
}]

// public route
const PublicRoute = () => {
    const token = localStorage.getItem("token") === "true";
    return token ? <Navigate to="/" replace /> : <Outlet />;
};

const PrivateRoute = () => {
    const token = localStorage.getItem("token") === "true";
    return token ? <Outlet /> : <Navigate to="/login" replace />;
}

const RouterPage = () => {
    return (
        <>
            <Router>
                <Routes>
                    {/* auth pages */}
                    <Route element={<PublicRoute />}>
                        {authPages.map((myPage) => (
                            <Route key={myPage.id} path={myPage.path} element={myPage.element} />
                        ))}
                        <Route path="*" element={<Login />} />
                    </Route>

                    {/* home pages */}
                    <Route path='' element={<DashBoardLayout />}>
                    <Route element={<PrivateRoute />}>
                        {dashboardPages.map((dPage) => (
                            <Route key={dPage.id} path={dPage.path} element={dPage.element} />
                        ))}
                        <Route path="*" element={<Home />} />
                        </Route>
                    </Route>
                </Routes>
            </Router>
        </>
    )
}

export default RouterPage
