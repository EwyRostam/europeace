import { useEffect, useState } from "react";
import Button from "./Button";

const images = [
  "/images/holding-globe.png",
  "/images/IMG_0891.jpeg",
  "/images/IMG_0892.jpeg",
  "/images/IMG_0893.jpeg",
  "/images/IMG_0894.jpeg",
  "/images/IMG_0895.jpeg"
];

export default function Header() {

  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 7000);

    return () => clearInterval(interval);
  }, []);

  return (
    <header className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {images.map((img, index) => (
        <img
          key={index}
          src={img}
          alt={`Holding hands background ${index + 1}`}
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000
      ${index === current ? "opacity-100" : "opacity-0"}`}
        />
      ))}
      <div className="relative z-10 w-11/12 text-white text-center font-serif max-w-2xl">
        <h1 className="text-5xl md:text-7xl sm:text-5xl font-bold text-shadow-lg/40 mb-4">
          Skapa fred
        </h1>
        <h2 className="text-2xl md:text-4xl sm:text-2xl text-shadow-lg/40 mb-2">
          En cirkel i taget
        </h2>
        <div className="mt-8 flex justify-center">
          <Button color={"white"}>Se introduktionsvideo</Button>
        </div>
      </div>
    </header>
  );
}