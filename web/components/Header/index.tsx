import "./style.scss";
import React, { useState } from "react";
import Link from "next/link";
import { NavigationMenu } from "../NavigationMenu";

type HeaderProps = {
    navigationMenu: React.ReactNode,
}

export function Header(props: HeaderProps) {

    const [ active, setActive ] = useState(false);

    return (
        <header className="header">
            <div className="title">
                <img src="/logo.png" alt="Logo Laboratório de Ideias" />
                <h2>Laboratório de Ideias</h2>
            </div>
            {props.navigationMenu}
        </header>
    )
}