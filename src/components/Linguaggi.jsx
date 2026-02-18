import { useState } from "react";

export default function Linguaggi(props) {
    const { titolo, contenuto } = props;
    const [isOpen, setIsOpent] = useState(false);

    return (
        <div>
            <div className="languages-card">
                <button
                    onClick={() => { setIsOpent((current) => !current) }}>{titolo}
                </button>
                {isOpen && <p>{contenuto}</p>}
            </div>
        </div>
    )
}