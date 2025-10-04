import Button from '../components/Button'
import Header from '../components/Header'
import PageTemplate from '../components/PageTemplate'
import { Compendium, Dove, PlayButton } from '../Icons'

function Home() {

    return (
        <>
            <PageTemplate>
                <Header />
                <section className="bg-sand p-20 flex flex-col items-center font-serif">
                    <h2 className="text-primary text-2xl md:text-4xl mb-2">Startpaket</h2>
                    <div className="gap-5 mt-5 mb-8 sm:grid sm:grid-cols-3">
                        <div className="m-2 size-30 bg-white rounded-md flex items-center justify-center">
                            <PlayButton className="size-20 stroke-primary" stroke="1" />
                        </div>
                        <div className="m-2 size-30 bg-white rounded-md flex items-center justify-center">
                            <Compendium className="size-20 stroke-primary" stroke="1" />
                        </div>
                        <div className="m-2 size-30 bg-white rounded-md flex items-center justify-center">
                            <Dove />
                        </div>
                    </div>
                    <Button color={"green"}>Ladda ned startpaket</Button>
                </section>
                <section className="text-primary bg-white p-20 flex flex-col items-center font-serif">
                    <h2 className="text-center text-2xl md:text-4xl mb-2">Fredsaktivist sökes</h2>
                    <div className="flex flex-col md:flex-row items-start gap-6">
                        <div className="w-[320px] h-[220px] md:w-[340px]">
                            <video className="w-full h-full rounded-lg object-cover" controls>
                                <source src="/videos/Aktivistfilmen.mp4" type="video/mp4" />
                                Your browser does not support the video tag.
                            </video>
                        </div>
                        <div className="w-[320px] h-[220px] md:w-[340px] flex flex-col justify-between">
                            <p className="text-center md:text-left md:truncate md:overflow-hidden">
                                Här ägnar vi oss åt en enda sak:
                                <br /> Göra fred, här och nu.
                                <br /> Vi gör detta genom att:
                                <br /> Göra fred inom oss själva - Inre fred
                                <br /> Göra fred med andra - Ömsesidig fred
                                <br /> Göra kollektiv fred - Exponentiell fred i Europa
                            </p>
                            <Button color="green">Läs mer</Button>
                        </div>
                    </div>
                </section>
            </PageTemplate>
        </>
    )
}

export default Home
