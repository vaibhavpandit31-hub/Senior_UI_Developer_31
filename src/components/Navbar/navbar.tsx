
import React from "react";
import Link from "next/link";



const Navbar = () => {
    return (
        <div>
            <nav>
                <div>
                    <div>
                        <ul className="flex list-none p-0 gap-12">
                            <li>
                                <Link
                                    href="/"
                                    style={{ fontSize: "30px" }}
                                >
                                    Home
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="/about"
                                    style={{ fontSize: "30px" }}
                                >
                                    About
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="/contact"
                                    style={{ fontSize: "30px" }}
                                >
                                    Contact
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="/services"
                                    style={{ fontSize: "30px" }}
                                >
                                    Services
                                </Link>
                            </li>
                        </ul>
                    </div>
                </div>
            </nav>
        </div>
    );
};

export default Navbar;