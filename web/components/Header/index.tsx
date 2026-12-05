import "./style.scss";
import { PrimaryButton } from "../PrimaryButton";
import Link from "next/link";
import { useRouter } from "next/navigation";

type HeaderProps = {
    back?: boolean,
}

export function Header(props: HeaderProps) {

    const router = useRouter();

    return (
        <header className="header">
            <nav className="header-nav">
            <div className="images">
                <img 
                    src={"/logo.png"} 
                    alt="Laboratório de Ideias Logo" 
                    />
                <img 
                    src={"/ifrs-logo.svg"} 
                    alt="IFRS Logo" 
                />
            </div>
            <ul className="nav-list">
                <li>
                    {props.back ? (
                        <PrimaryButton
                            isNav
                            insideText="Voltar"
                            icon={<span className="material-symbols-outlined">arrow_back</span>}
                            onClick={() => router.back()}
                        />
                    )
                    :
                    (
                        <Link href={"./cadastroIdeia"}>
                            <PrimaryButton
                                insideText="Cadastrar ideia"
                                icon={<span className="material-symbols-outlined">edit</span>}
                                isNav
                            />
                        </Link>
                    )
                    }
                </li>
            </ul>
            </nav>
        </header>
    )
}