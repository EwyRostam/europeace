import Footer from "./Footer";
import NavBar from "./NavBar";
type Props = {
    children: React.ReactNode;
}

export default function PageTemplate({ children }: Props) {

    return (
        <section className="w-full h-screen">
            <NavBar />
            {children}
            <Footer />
        </section>
    )
}