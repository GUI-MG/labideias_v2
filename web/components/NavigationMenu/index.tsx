import { useState } from "react";
import "./style.scss";
import Link from "next/link";

type NavigationMenuProps = {
    abas?: string[],
    title?: boolean,
}

export function NavigationMenu(props: NavigationMenuProps) {

    const [ active, setActive ] = useState(false)

    return (
        <section className="navigation">
            {props.title ? 
            <header className="navigation-header">
                <h4>Navegação da Página</h4>
            </header> : ""}
            <div className="navigation-items">
                {props.abas ? props.abas.map((aba, index) => (
                    <li 
                    className={`nav-list-item`} 
                    key={index}>
                        <Link
                        className={`nav-list-link ${active ? "active" : ""}`}
                        href={`#${aba}`} 
                        onClick={() => setActive(!active)}
                        key={index}>
                            {aba}
                        </Link>
                    </li>
                )) : ""}
            </div>
        </section>
    )
}