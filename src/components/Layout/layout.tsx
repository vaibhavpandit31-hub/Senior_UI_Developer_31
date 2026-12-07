import Navbar from "@/components/Navbar/navbar";
import { ReactNode } from "react";

const Layout = ({ children } : { children: ReactNode }) => {
    return (
        <div>
            <Navbar />
            <main>{children}</main>
        </div>
    );
};

export default Layout;