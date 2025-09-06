import Button from "./Button";

// const images = [
// "../images/holding-globe.png",
// ];

export default function Header() {
  return (
    <header className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background image with grayscale and blur */}
      <div
        className="absolute inset-0 w-full h-full bg-center bg-cover filter grayscale-[50%]"
        style={{
          backgroundImage: "url('../images/holding-globe.png')",
        }}
      >
        {/* Blur overlay */}
        <div className="absolute inset-0 w-full h-full backdrop-blur-s" />
      </div>
      {/* Text content */}
      <div className="relative z-10 w-11/12 text-white text-center font-serif">
        <h1 className="text-5xl md:text-7xl font-bold text-shadow-lg/40 mb-4">
          Skapa fred
        </h1>
        <h2 className="text-2xl md:text-4xl text-shadow-lg/40 mb-2">
          En cirkel i taget
        </h2>
        <div className="mt-8 flex justify-center">
          <Button color={"white"}>Se introduktionsvideo</Button>
        </div>
      </div>
    </header>
  );
}