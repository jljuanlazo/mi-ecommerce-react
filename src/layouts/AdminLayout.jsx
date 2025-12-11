import {Outlet} from "react-router-dom";
import { Footer } from "../components/Footer/Footer";

export const AdminLayout =() =>{
    return(
        <div className="admin-layout">
            <Outlet/>
            <Footer/>
        </div>
    );
 };