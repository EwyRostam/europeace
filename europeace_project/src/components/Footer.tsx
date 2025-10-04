import { Link } from "react-router-dom";

export default function Footer() {
    return (
        <footer className="bg-sand grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5 
                   font-serif text-primary p-6 text-center sm:text-left">
            <Link to="/info">Om oss</Link>
            <p>info@europeace.org</p>
            <Link to="/integritet">Integritets policy</Link>
            <p>© 2025 Europeace</p>
            <Link to="/krediter">Tacksamhet och krediter</Link>
        </footer>
    )
}