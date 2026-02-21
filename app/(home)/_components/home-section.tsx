import Image from "next/image";

const headerStyle =
  "text-7xl font-bold uppercase font-oswald sm:text-8xl lg:text-9xl";

const paraStyle = "md:text-xl font-light";

export default function HomeSection() {
  return (
    <div className="flex  max-w-screen-xl w-full items-center justify-center pt-[5rem] flex-col">
      <div className="flex items-center flex-col gap-y-2 md:gap-y-4">
        <p className={paraStyle}>
          👋 hello, I am <span className="font-semibold">Parth Chawande</span>,
          a freelance
        </p>
        <h1 className={headerStyle}>Fullstack</h1>
        <h1 className={headerStyle}>Developer</h1>
        <p className={paraStyle}>🌏 based in Mumbai, India.</p>
      </div>
    </div>
  );
}
