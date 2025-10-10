import { useState } from 'react';
import { pdfjs, Document, Page } from 'react-pdf';
import 'react-pdf/dist/Page/AnnotationLayer.css';
import 'react-pdf/dist/Page/TextLayer.css';
import type { PDFDocumentProxy } from 'pdfjs-dist';
import PageTemplate from '../components/PageTemplate';

pdfjs.GlobalWorkerOptions.workerSrc = new URL(
    'pdfjs-dist/build/pdf.worker.min.mjs',
    import.meta.url,
).toString();

const options = {
    cMapUrl: '/cmaps/',
    standardFontDataUrl: '/standard_fonts/',
    wasmUrl: '/wasm/',
};


export default function Texter() {
    const [numPages, setNumPages] = useState<number>();

    function onDocumentLoadSuccess({ numPages: nextNumPages }: PDFDocumentProxy): void {
        setNumPages(nextNumPages);
    }

    return (
        <PageTemplate>
            <div className="flex flex-col items-center px-4 sm:px-6 md:px-10 py-6 sm:py-10">
                <div
                    className="overflow-x-auto w-full flex justify-center"
                    style={{
                        transform: `scale(${Math.min(window.innerWidth / 800, 1)})`,
                        transformOrigin: "top center",
                    }}
                >
                    <div className="inline-block min-w-max">
                        <Document className="flex flex-col items-center" file="/documents/Kompenium_english.pdf" onLoadSuccess={onDocumentLoadSuccess} options={options}>
                            {Array.from(new Array(numPages), (_el, index) => (
                                <Page
                                    className="my-4 shadow-xl rounded-2xl"
                                    key={`page_${index + 1}`}
                                    pageNumber={index + 1}
                                />
                            ))}
                        </Document>
                    </div>
                </div>
            </div>
        </PageTemplate>
    );
}

