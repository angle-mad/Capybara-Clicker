"use client";
import Image from "next/image";
import JollyOrpheusClick from "./components/JollyOrpheusClick";
import {useState} from "react";

export default function Home() {
  const [count, setCount] = useState(0);
  
  return (
    <div className="min-h-screen bg-[#4D8AA8]">
      <main className="flex min-h-screen flex-col items-center justify-center">
        <div className="flex flex-col items-center gap-6 text-center">
          <h1 className="text-6xl self-center my-10 font-[family-name:var(--font-bebas-neue)]">Capybara Clicker</h1>
        <p className="text-3xl font-bold font-[family-name:var(--font-oswald)]">Clicked {count} times!</p>
          <JollyOrpheusClick onClick={() => {setCount(count + 1)}} />
        </div>
      </main>
    </div>
  );
}