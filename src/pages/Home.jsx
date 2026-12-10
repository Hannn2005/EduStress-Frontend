import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Hero from "../components/Hero";
import About from "../components/About";
import InputInfo from "../components/InputInfo";
import Privacy from "../components/Privacy";

export default function Home() {
  const { hash, key } = useLocation();

  // Scroll ke bagian yang dituju saat datang dari tautan seperti /#privasi
  useEffect(() => {
    if (!hash) return;
    document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: "smooth" });
  }, [hash, key]);

  return (
    <>
      <Hero />
      <About />
      <InputInfo />
      <Privacy />
    </>
  );
}
