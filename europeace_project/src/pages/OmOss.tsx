import PageTemplate from "../components/PageTemplate";

function OmOss() {
    return (
        <PageTemplate>
            <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden px-4 sm:px-6 lg:px-8 py-16 bg-white text-primary font-serif">
                <article className="w-full max-w-3xl text-center sm:text-left space-y-4">
                    <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
                        Om oss
                    </h1>
                    <p className="text-base sm:text-lg leading-relaxed">
                        Europeace – exponentiell fred är en politisk, ideologisk och religiös
                        obunden gräsrotsrörelse som skapar fred konkret och praktiskt, steg
                        för steg – inom den enskilda, mellan individer, i samhället och mellan
                        nationer.
                    </p>
                    <p className="text-base sm:text-lg leading-relaxed">
                        Alla som längtar till fred skapar fred tillsammans här och nu, och
                        bidrar till rörelsens utveckling och spridning genom fredscirklarna.
                    </p>
                </article>
            </section>
        </PageTemplate>
    );
}

export default OmOss;
