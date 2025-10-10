import { useState } from "react"
import IconCircle from "../components/IconCircle"
import PageTemplate from "../components/PageTemplate"
import { LeftArrow, RightArrow } from "../Icons"

const videoLinks: string[] = [
    "https://www.youtube.com/embed/Mx4DXFK5MhM?si=Wq3E7dx-pRvJmo5x", // Steg 1
    "https://www.youtube.com/embed/rdk0PL27Hlc?si=107iY2cwV0XKv06o",
    "https://www.youtube.com/embed/ChirSLFmQ04?si=-6d6QAr31HiDJ6pk",
    "https://www.youtube.com/embed/qrd0Sh6wCk8?si=6wVUneE1a4bZ23yU",
    "https://www.youtube.com/embed/jati2i5elnw?si=Nvx2cfwglkzqn3Mo",
    "https://www.youtube.com/embed/zuPIISlp0OA?si=hQsj5H2JxuR-pdrC",
    "https://www.youtube.com/embed/nUv_9PiQQvg?si=BZHXB9gAbYN8HbdT",
    "https://www.youtube.com/embed/CbN_3Bm3MAo?si=ZxybQuLELrTtekA8",
    "https://www.youtube.com/embed/VZ-maxh-G7U?si=vX4h9HTM-mXKRmzX"
]


function Video() {
    const [videoLink, setVideoLink] = useState<string>(videoLinks[0])

    const currentIndex = videoLinks.indexOf(videoLink);

    const visibilityLeft = currentIndex === 0 ? "invisible" : "";
    const visibilityRight = currentIndex === 8 ? "invisible" : "";

    return (
        <PageTemplate>
            <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden px-4 sm:px-6 lg:px-8 py-12">
                <div className="w-full max-w-5xl aspect-video">
                    <iframe className="w-full h-full rounded-xl"
                        src={videoLink} title="YouTube video player"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                        referrerPolicy="strict-origin-when-cross-origin" allowFullScreen>
                    </iframe>
                </div>
                <div className="flex justify-between w-full py-6 sm:py-8">
                    <IconCircle className={visibilityLeft} onClick={() => {
                        setVideoLink(videoLinks[currentIndex - 1]);
                    }}>
                        <LeftArrow />
                    </IconCircle>

                    <p className="text-sm sm:text-base text-gray-700 font-serif">
                        Steg {currentIndex + 1} av {videoLinks.length}
                    </p>

                    <IconCircle className={visibilityRight} onClick={() => {
                        setVideoLink(videoLinks[currentIndex + 1]);
                    }}>
                        <RightArrow />
                    </IconCircle>

                </div>
            </section>
        </PageTemplate>
    )
}

export default Video
