"use client"

import Link from "next/link"
import style from './ActiveLink.module.css';
import { usePathname } from "next/navigation";

interface Props {
    path: string;
    label:string;
}

export const ActiveLink:React.FC<Props> = ({path, label}) => {

    const pathName = usePathname();

    return (
        <Link className={`${style.link} ${pathName.includes(path) && style['active-link']}`} href={path}>{label}</Link>
    )
}
