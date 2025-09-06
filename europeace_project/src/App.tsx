import './App.css'
import Button from './components/Button'
import Header from './components/Header'
import Page from './components/Page'
import { Compendium, Dove, PlayButton } from './Icons'

function App() {

    return (
        <>
            <Page>
                <Header />
                <section className="bg-sand p-20 flex flex-col items-center font-serif">
                    <h2 className="text-primary text-2xl md:text-4xl mb-2">Startpaket</h2>
                    <div className="grid grid-cols-3 gap-5 mt-5 mb-8">
                        <div className="size-30 bg-white rounded-md flex items-center justify-center">
                            <PlayButton className="size-20 stroke-primary" stroke="1" />
                        </div>
                        <div className="size-30 bg-white rounded-md flex items-center justify-center">
                            <Compendium className="size-20 stroke-primary" stroke="1" />
                        </div>
                        <div className="size-30 bg-white rounded-md flex items-center justify-center">
                            <Dove />
                        </div>
                    </div>
                    <Button color={"green"}>Ladda ned startpaket</Button>
                </section>
                <section className="text-primary bg-white p-20 flex flex-col items-center font-serif">
                    <h2 className="text-2xl md:text-4xl mb-2">Fredscirkelns syfte</h2>
                    <div className="flex items-start space-x-3">
                        <video className="rounded-lg" width="320" height="240" controls>
                            <source src="../videos/Aktivistfilmen.mp4" type="video/mp4" />
                            Your browser does not support the video tag.
                        </video>
                        <p className="w-90 h-60">
                            Här ägnar vi oss åt en enda sak:
                            <br/> Göra fred, här och nu.
                            <br/>Vi gör detta genom att:
                            <br/>Göra fred inom oss själva - Inre fred
                            <br/>Göra fred med andra - Ömsesidigt fred
                            <br/>Göra kollektiv fred - exponentiell fred i Europa.
                            <br/><Button color={"green"}>Läs mer</Button>
                        </p>
                    </div>
                </section>
            </Page>
        </>
    )
}

export default App
