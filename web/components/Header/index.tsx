import "./style.scss";
import { useRouter } from "next/navigation";
import { ABASHOMEPAGE } from "../commonData";


export function Header() {

    const router = useRouter();
    const ABAS = ABASHOMEPAGE;

    return (
        <header className="header">
            <nav className="nav-list">
              <ul className="abas-list">
                {ABAS.map((index, aba) => {
                    return <li className="nav-list-item" key={index}>{aba}</li>;
                })}  
              </ul>
            </nav>
        </header>
    )
}