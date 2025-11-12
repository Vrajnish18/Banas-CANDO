import React, { useState } from "react";
import { IoHomeSharp } from "react-icons/io5";
import { AiFillDashboard } from "react-icons/ai";
import { BiSolidMessageSquareEdit } from "react-icons/bi";
import { NavLink, Outlet } from "react-router-dom";
import { FaChevronDown, FaChevronUp } from "react-icons/fa";
import { FaToolbox } from "react-icons/fa";
import { FaFolderOpen } from "react-icons/fa";

const navLinks = [
    { label: "Home", icon: <IoHomeSharp />, path: "/" },
    { label: "Dashboard", icon: <AiFillDashboard />, path: "dashboardpage" },
    {
        label: "Master",
        icon: <FaFolderOpen />,
        children: [
            {
                label: "Employee",
                icon: <FaToolbox />,
                children: [
                    { label: "New", icon: <BiSolidMessageSquareEdit />, path: "add" },
                    { label: "Edit", icon: <BiSolidMessageSquareEdit />, path: "edit" },
                    { label: "Import", icon: <BiSolidMessageSquareEdit />, path: "import" },
                    { label: "Transfer", icon: <BiSolidMessageSquareEdit />, path: "transfer" },
                ],
            },
            //   { label: "Department", path: "master/department" },
        ],
    },
];

const DashBoardLayout = () => {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const [openMenus, setOpenMenus] = useState({});

    const toggleMenu = (label) => {
        setOpenMenus((prev) => ({ ...prev, [label]: !prev[label] }));
    };

    const handelLogOut = () => {
        localStorage.clear();
        window.location.reload();
    }

    const renderNavItems = (links, level = 0) => {
        return links.map((link, index) => {
            const hasChildren = link.children && link.children.length > 0;
            const isOpen = openMenus[link.label];

            return (
                <div key={index}>
                    {/* dropdown */}
                    {hasChildren ? (
                        <div
                            onClick={() => toggleMenu(link.label)}
                            className={`flex items-center justify-between gap-2 px-[20px] py-[10px] border-b border-[#adadad] cursor-pointer hover:bg-[#1f7c73] transition-all ${level === 0 ? "" : "pl-[30px]"
                                }`}
                        >
                            <div className="flex items-center gap-2">
                                {link.icon && <span>{link.icon}</span>}
                                {isSidebarOpen && <span>{link.label}</span>}
                            </div>
                            {isSidebarOpen && (
                                <span>{isOpen ? <FaChevronUp size={12} /> : <FaChevronDown size={12} />}</span>
                            )}
                        </div>
                    ) : (
                        <NavLink
                            to={link.path}
                            style={{ textDecoration: "none", color: "black" }}
                            className={({ isActive }) =>
                                `block px-[${level > 0 ? "40px" : "20px"}] py-[10px] border-b border-[#adadad] hover:bg-[#1f7c73] ${isActive ? "bg-[#1f7c73] text-white" : ""
                                }`
                            }
                        >
                            <div className="flex items-center gap-[10px]">
                                {link.icon}
                                {isSidebarOpen && <span>{link.label}</span>}
                            </div>
                        </NavLink>
                    )}

                    {/* Submenu */}
                    {hasChildren && isOpen && (
                        <div className="ml-[10px]">
                            {renderNavItems(link.children, level + 1)}
                        </div>
                    )}
                </div>
            );
        });
    };

    return (
        <div className="flex">
            {/* Sidebar */}
            <div
                className={`bg-[#2ba09a] mt-[50px] overflow-y-auto text-black h-[100vh] fixed top-0 left-0 transition-all duration-300 overflow-hidden ${isSidebarOpen ? "w-[200px]" : "w-0"
                    }`}
            >
                <div>{renderNavItems(navLinks)}</div>
            </div>

            {/* Main Content */}
            <div className={`flex-1 transition-all duration-300 ${isSidebarOpen ? "ml-[200px]" : "ml-0"}`}>
                {/* Header */}
                <div className="bg-[#2ba09a] w-full fixed top-0 left-0 z-10">
                    <div className="px-[20px]">
                        <div className="flex justify-between items-center h-[50px]">
                            <div className="flex gap-[20px]">
                                <button
                                    onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                                    className="cursor-pointer rounded-md transition-colors"
                                >
                                    <svg
                                        className="w-6 h-6"
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth={2}
                                            d="M4 6h16M4 12h16M4 18h16"
                                        />
                                    </svg>
                                </button>
                                <p className="py-[10px] text-white">Banas CANDO</p>
                            </div>
                            <div>
                                <button onClick={handelLogOut} className="text-white hover:underline">Logout</button>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Main Outlet */}
                <div className="mt-[50px] p-[30px] bg-[#f7f9fc] h-[calc(100vh-50px)] overflow-y-auto">
                    <Outlet />
                </div>
            </div>
        </div>
    );
};

export default DashBoardLayout;
