import { Candle, Heart, Message, PlayButton, Location } from "./Icons";

export default function Checklist() {
    return (
        <>
            <article className="flex flex-col items-center font-serif">
                <h1>Checklista: </h1>
                <h2>Såhär skapar du en fredscirkel</h2>
            </article>
            <ul className="[&>li]:flex [&>li]:items-start [&>li]:space-x-3">
                <li>
                    <Heart /><p>Bestäm syfte och intention</p>
                </li>
                <li>
                    <Location /><p>Hitta platsen och bjud in deltagare</p>
                </li>
                <li>
                    <Candle /><p>Skapa en varm inramning</p>
                </li>
                <li>
                    <PlayButton /><p>Genomför första mötet</p>
                </li>
                <li>
                    <Message /><p>Registrera er och håll kontakten</p>
                </li>
            </ul>
        </>
    )
}