import { useState } from "react";
import "./style.scss";
import Link from "next/link";

type NavigationMenuProps = {
    abas: string[],
    title?: boolean,
    indexOnItems?: boolean,
    backgroundColor?: boolean,
}

export function NavigationMenu(props: NavigationMenuProps) {

    const [ active, setActive ] = useState(false)

    return (
        <section className="navigation" style={{backgroundColor: `${props.backgroundColor ? `$superficieSecundaria` : ""}`}}>
            {props.title ? 
            <header className="navigation-header">
                <h4>Navegação da Página</h4>
            </header> : ""}
            <ul className="navigation-items">
                {props.abas.map((aba, index) => {
                    let indexCorrigido = null;
                    if(props.indexOnItems) indexCorrigido = "0" + (index+1);

                    const ABAINDEX = aba.toLocaleLowerCase();

                    return <li 
                    className={`navigation-items-item`} 
                    key={index}>
                        <Link
                        className={`navigation-items-item-link ${active ? "active" : ""}`}
                        href={`#${ABAINDEX}`} 
                        onClick={() => setActive(!active)}
                        key={index}>
                            {props.indexOnItems ? ( 
                                indexCorrigido + ". " + aba
                            )
                            :
                            (aba)
                            }
                        </Link>
                    </li>
                })}
            </ul>
        </section>
    )
}