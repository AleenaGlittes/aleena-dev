import Image from "next/image";
import Hero from "../components/Hero";
import About from "../components/About"
import Work from "../components/Work";
import Technologies from "../components/Technologies"
import GetinTouch from "../components/GetinTouch"

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Work />
      <Technologies/>
      <GetinTouch/>
    </>
  );
}
