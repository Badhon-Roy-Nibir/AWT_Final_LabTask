"use client";
import Link from "next/link";
import { usePathname } from "next/navigation"

export default function Navbar(){
    const pathName = usePathname();
    const links = [
        {name: "Home", href: "./"},
        {name: "Products", href: "./products"},
        {name: "About", href: "./about"},
        {name: "Help", href: "./help"}
    ]
    return(
        <nav className="bg-blue-600 p-5 text-white">
            <div className="flex gap-6 justify-center">
                {
                    links.map((link) => (
                        <Link href={link.href} key={link.href} className={pathName === link.href ? "font-bold underline"
                : "hover:underline"}>
                    {link.name}
                </Link>
                    ))
                }


            </div>

        </nav>
    )
}