import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";

function Layout() {
    return (
        <>
            <Navbar />
            <div
                style={{
                    maxWidth: "1200px",
                    margin: "0 auto",
                    padding: "80px 20px"
                }}
            >
                <Outlet />
            </div>
        </>
    );
}

export default Layout;
