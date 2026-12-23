import React from "react";
import "./style.scss";

type NavButtonProps = React.HtmlHTMLAttributes<HTMLButtonElement> & {
    insideText: string,
    icon?: React.ReactNode,
    isDropMenu?: boolean,
}

export function NavButton(props: NavButtonProps) {
    return (
        <button
            type="button"
            className="navbutton"
            onClick={props.onClick}
            aria-label={props["aria-label"]}
            
        >
            {props.isDropMenu ? (
                <>
                    {props.insideText}
                    {props.icon}
                </>
            )
            :
            (
                <>
                    {props.icon}
                    {props.insideText}
                </>
            )
            }
        </button>
    )
}