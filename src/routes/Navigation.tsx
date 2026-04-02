import { BrowserRouter } from "react-router-dom";
import { Routes, Route, NavLink } from "react-router-dom";
import logo from '../logo.svg';

import { Suspense } from "react";
import { ShoppingPage } from "../patrones/pages/ShoppingPage";

export const Navigation = () => {
    return (
        <Suspense fallback={<h1>Loading...</h1>}>
        <BrowserRouter>
            <div className="main-layout">
                <nav>
                    <img src={logo} alt="Logo" />
                    <ul>
                      <li className="nav-item">
                        <NavLink to="/" className={({ isActive }) => isActive ? 'nav-active' : ''}>Shopping</NavLink>
                      </li> 
                    </ul>
                </nav>
                <div>
                <Routes>
                    <Route path="/" element={<ShoppingPage />} />
                    <Route path="/*" element={<h1>404 Not Found</h1>} />        
                </Routes>
                </div>
            </div>
        </BrowserRouter>
        </Suspense> 
    )
}
