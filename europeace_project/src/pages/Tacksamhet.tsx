import PageTemplate from "../components/PageTemplate"

function OmOss() {

    return (
        <PageTemplate>
            <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden">
                <article className="size-100">
                    <h1 className="text-2xl font-bold">Tacksamhet & krediter</h1>
                    <p>Fotograf Anders Eliasson står för videofilmerna och bilderna,
                        industribilder.se
                        <br /><span className="font-bold">Varmt tack Anders.</span><br />
                        <br />Det musikstycket som du lyssnar på i början av Utbildnings videorna är från musikern och
                        kompositören Lisa Grotherus’s låt ”Förlåt mamma”. Du kan lyssna på Lisas musik här:
                        <br />Spotify
                        <br />Bandcamp
                        <br />Soundcloud
                        <br /><span className="font-bold">Varmt tack Lisa.</span></p>
                </article>
            </section>
        </PageTemplate>
    )
}

export default OmOss
