import Page from "../components/Page"
import { LeftArrow, RightArrow } from "../Icons"

function Video() {

    return (
        <Page>
            <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden">
                <div className="w-200">
                    <video className="w-full h-full rounded-lg object-cover" controls>
                        <source src="/videos/Aktivistfilmen.mp4" type="video/mp4" />
                        Your browser does not support the video tag.
                    </video>
                </div>
                <div className="flex p-10 justify-between w-full">
                    <LeftArrow />
                    <RightArrow />
                </div>
            </section>
        </Page>
    )
}

export default Video
