import { HomeIcon } from "@primer/octicons-react";
import Link from "next/link";
import { ActiveLink } from "@/components";

const navItems = [
    {path: '/about', label: 'About'},
    {path: '/pricing', label: 'Pricing'},
    {path: '/contact', label: 'Contact'},
]

export const Navbar = async () => {

    return (
        <nav className="flex bg-blue-800/30 p-2 m-2 rounded">
            <Link href={"/"} className="flex items-center justify-center gap-2">
                <HomeIcon />
                <span className="self-center">Home</span>
            </Link>
            <div className="flex flex-1"></div>
            {
                navItems.map((navItem) => (
                    <ActiveLink key={navItem.path} {...navItem} />
                ))
            }            
        </nav>
    )
}
