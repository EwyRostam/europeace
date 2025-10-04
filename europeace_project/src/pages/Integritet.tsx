import PageTemplate from "../components/PageTemplate"

function OmOss() {

    return (
        <PageTemplate>
            <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden">
                <article className="size-100">
                    <h1 className="text-2xl font-bold">Integritetspolicy</h1>
                    <p><span className="font-bold">europeace.org</span> arbetar för försoning och fred.
                        <br />Vi hanterar alla personuppgifter med
                        respekt, varsamhet och full transparens. Vi värnar om din integritet.<br />
                        <br />När du deltar i fredscirklar, laddar ner material eller registrerar dig på vår hemsida samlar vi endast in de
                        personuppgifter som behövs (t.ex. namn och e-postadress). Dessa används enbart för att
                        ge dig tillgång till vårt material och information om kommande aktiviteter.<br />
                        <br />Vi delar aldrig dina uppgifter med tredje part utan ditt samtycke. Du kan när som helst begära att vi
                        raderar dina uppgifter genom att kontakta oss på
                        info@europeace.org</p>
                </article>
            </section>
        </PageTemplate>
    )
}

export default OmOss
