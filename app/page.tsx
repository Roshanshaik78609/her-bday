"use client";

import { motion } from "framer-motion";
import { useRef, useState } from "react";

export default function Home() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
const [playing, setPlaying] = useState(false);
  return (
    <main className="relative h-screen overflow-hidden bg-[#1a1410] text-[#f3e7d8]">

      {/* Background Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,190,120,0.15),transparent_60%)]" />

      {/* Film Grain Texture */}
      <div className="absolute inset-0 opacity-10 mix-blend-soft-light bg-[url('https://www.transparenttextures.com/patterns/asfalt-dark.png')]" />

      {/* Ambient Lights */}
      <div className="absolute top-20 left-20 w-72 h-72 bg-amber-200/10 blur-3xl rounded-full" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-orange-300/10 blur-3xl rounded-full" />
      <motion.div
  animate={{
    y: [0, -20, 0],
  }}
  transition={{
    repeat: Infinity,
    duration: 8,
    ease: "easeInOut",
  }}
  className="absolute top-40 left-1/3 w-2 h-2 bg-[#f3e7d8]/20 rounded-full blur-[1px]"
/>

<motion.div
  animate={{
    y: [0, -15, 0],
  }}
  transition={{
    repeat: Infinity,
    duration: 10,
    ease: "easeInOut",
  }}
  className="absolute bottom-40 right-1/4 w-3 h-3 bg-[#d8c2aa]/10 rounded-full blur-[2px]"
/>
<audio
  ref={audioRef}
  loop
  onLoadedData={() => {
    if (audioRef.current) {
      audioRef.current.volume = 0.10;
    }
  }}
>
  <source src="/ambience2.mp3" type="audio/mpeg" />
</audio>

<button
  onClick={() => {
    if (playing) {
      audioRef.current?.pause();
    } else {
      audioRef.current?.play();
    }

    setPlaying(!playing);
  }}
  className="absolute top-6 right-6 z-20 border border-[#d8c2aa]/20 px-4 py-2 rounded-full text-xs tracking-[0.2em] uppercase bg-[#1a1410]/40 backdrop-blur-md hover:bg-[#2a211b]/60 transition-all duration-500"
>
  {playing ? "pause ambience" : "play ambience"}
</button>
      {/* Main Content */}
      <div
      id="intro-section"
      className="relative z-10 flex flex-col items-center justify-center h-full px-6 text-center">

        <motion.h1
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 2 }}
          className="text-3xl md:text-5xl font-serif leading-relaxed max-w-3xl"
        >
          For someone who has been strong for too long.
        </motion.h1>

        

        <motion.button
  initial={{ opacity: 0 }}
  animate={{ opacity: 1 }}
  transition={{ delay: 2.5, duration: 0.5 }}
  onClick={() => {
    document
      .getElementById("letter-section")
      ?.scrollIntoView({ behavior: "smooth" });
  }}
  className="mt-12 px-6 py-3 border border-[#d8c2aa]/30 rounded-full hover:bg-[#f3e7d8]/10 transition-all duration-500 tracking-wide text-sm uppercase"
>
  come sit for a while
</motion.button>

      </div>
      <motion.section
  id="letter-section"
  initial={{ opacity: 0, scale: 0.97 }}
whileInView={{ opacity: 1, scale: 1 }}
transition={{ duration: 1.4 }}
viewport={{ once: true }}
  className="min-h-screen flex items-center justify-center px-6 bg-[#140f0c]"
>
  <div className="max-w-3xl text-center text-[#e8d9c8]">

    <motion.h2
  initial={{ opacity: 0, y: 20 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 1.4 }}
  viewport={{ once: true }}
  className="text-4xl font-serif mb-10"
>
      A quiet thought<span className="animate-pulse">.</span>
    </motion.h2>

  <div className="space-y-8 text-lg leading-9 text-[#cdb8a3]">

  <motion.p
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.8 }}
    viewport={{ once: true }}
  >
    I think some people become “difficult”
    only after life asks too much from them
    too early.
  </motion.p>

  <motion.p
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ delay: 0.3, duration: 0.8 }}
    viewport={{ once: true }}
  >
    And sometimes… being tired for too long
    makes a person forget what peace even
    feels like.
  </motion.p>

  <motion.p
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ delay: 0.6, duration: 0.8 }}
    viewport={{ once: true }}
  >
    So for today,
    this space asks nothing from you.
  </motion.p>

</div>
<motion.div
  initial={{ opacity: 0, scale: 0.96 }}
  whileInView={{ opacity: 1, scale: 1 }}
  transition={{ delay: 0.4, duration: 1 }}
  viewport={{ once: true }}
  className="mt-16 border border-[#7a5c45]/30 bg-[#1b1511]/60 backdrop-blur-md rounded-3xl px-8 py-10 shadow-2xl hover:shadow-[0_0_40px_rgba(214,176,140,0.08)] transition-all duration-700"
>
  <p className="italic text-[#d7c1ab] text-lg leading-8">
    “I hope one day life feels lighter on your heart.
    Not because you forced it to…
    but because you finally found moments where you could breathe.”
  </p>
</motion.div>
<div className="flex justify-center mt-4">
  <button
    onClick={() => {
      document
  .getElementById("birthday-section")
  ?.scrollIntoView({ behavior: "smooth" });

document.getElementById("continue-button")?.classList.add("hidden");
    }}
    className="px-6 py-3 rounded-full border border-[#7a5c45]/30 text-[#c8ae96] hover:bg-[#1f1712] transition-all duration-500"
id="continue-button"
  >
    continue ↓
  </button>
</div>

  </div>
  
  
</motion.section>
<motion.section
id="birthday-section"
  initial={{ opacity: 0 }}  
  whileInView={{ opacity: 1 }}
  transition={{ duration: 1 }}
  viewport={{ once: true }}
  className="min-h-screen bg-[#120e0b] px-6 py-4 flex items-center justify-center"
>
  <div className="max-w-3xl w-full space-y-10 flex flex-col justify-center">

    <motion.h2
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 1 }}
      viewport={{ once: true }}
      className="text-4xl font-serif text-center text-[#f3e7d8]"
    >
      For Today.
    </motion.h2>

    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2, duration: 0.8 }}
      viewport={{ once: true }}
      className="border border-[#7a5c45]/20 rounded-3xl px-8 py-6 bg-[#1a1410]/40 backdrop-blur-md hover:bg-[#211913]/60 hover:border-[#9b7b61]/30 hover:-translate-y-1 transition-all duration-700"
    >
      <p className="text-[#d7c1ab] text-lg">
        I hope this day feels a little lighter for you.
      </p>
    </motion.div>
   

    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{
  delay: 0.4,
  duration: 1,
  ease: "easeOut"
}}
      viewport={{ once: true }}
      className="border border-[#7a5c45]/20 rounded-3xl px-8 py-6 bg-[#1a1410]/40 backdrop-blur-md hover:bg-[#211913]/60 hover:border-[#9b7b61]/30 hover:-translate-y-1 transition-all duration-700"
    >
      <p className="text-[#d7c1ab] text-lg">
        For today, you deserve to feel cared for too.
      </p>
    </motion.div>

    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{
  delay: 0.6,
  duration: 1,
  ease: "easeOut"
}}
      viewport={{ once: true }}
      className="border border-[#7a5c45]/20 rounded-3xl px-8 py-6 bg-[#1a1410]/40 backdrop-blur-md hover:bg-[#211913]/60 hover:border-[#9b7b61]/30 hover:-translate-y-1 transition-all duration-700"
    >
      <p className="text-[#d7c1ab] text-lg">
        I hope this year feels kinder to your heart Mahreen.
      </p>
    </motion.div>
    <div className="flex justify-center mt-8 mb-12">
  <button
    onClick={() => {
      document
        .getElementById("journey-section")
        ?.scrollIntoView({ behavior: "smooth" });

      document.getElementById("page3-button")?.classList.add("hidden");
    }}
    id="page3-button"
    className="px-6 py-3 rounded-full border border-[#7a5c45]/30 text-[#c8ae96] hover:bg-[#1f1712] transition-all duration-500"
  >
    continue ↓
  </button>
</div>

  </div>
</motion.section>
<motion.section
  id="journey-section"
  initial={{ opacity: 0 }}
  whileInView={{ opacity: 1 }}
  transition={{ duration: 1 }}
  viewport={{ once: true }}
  className="min-h-screen bg-[#0f0b08] px-6 pt-4 pb-24 flex justify-center items-start"
>

  <div className="max-w-3xl text-center text-[#f3e7d8] space-y-10">

    <motion.h2
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 1 }}
      viewport={{ once: true }}
      className="text-5xl font-serif"
    >
      and sometimes...
    </motion.h2>  

    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2, duration: 1 }}
      viewport={{ once: true }}
      className="space-y-1 text-lg leading-8 text-[#d7c1ab]"
    >

      <p>
        I don’t think you realize
        how far you’ve come.
      </p>

      <p>
        Not just the deadlines,
        the exams,
        the long days,
        or the pressure to keep up.
      </p>

      <p>
        But also the quiet responsibility
        of always needing to be strong.
      </p>
      <p> The kind of strong that nobody asks if you're okay, because they just assume you will be</p>

      <p>
        And somehow,
        through all the tired days,
        uncertain moments,
        expectations,
        and things left unsaid...
      </p>

      <p>
        you still kept going.
      </p>

      <p>
        You’ve come farther than you think.
      </p>

      <p>
        And I hope one day,
        you look back at this version of yourself
        with softness instead of pressure.
      </p>

      <p className="pt-6 text-[#f3e7d8]">
        Because this world may ask a lot from you sometimes...
      </p>

      <p className="text-[#f3e7d8] text-2xl font-serif">
        but today,
        I just hope you feel cared for.
      </p>
      <div className="flex justify-end items-start -mt-5 pr- -3">
  <button
    onClick={() => {
      document
        .getElementById("birthday-final")
        ?.scrollIntoView({ behavior: "smooth" });

      document.getElementById("page4-button")?.classList.add("hidden");
    }}
    id="page4-button"
    className="px-2 py-1 rounded-full border border-[#7a5c45]/30 text-[#c8ae96] hover:bg-[#1f1712] transition-all duration-500"
  >
    continue ↓
  </button>
</div>

    </motion.div>

  </div>

</motion.section>
<motion.section
  id="birthday-final"
  initial={{ opacity: 0 }}
  whileInView={{ opacity: 1 }}
  transition={{ duration: 1.2 }}
  viewport={{ once: true }}
  className="min-h-screen bg-[#0c0907] px-6 flex items-center justify-center relative overflow-hidden"
>

  <div className="absolute w-[500px] h-[500px] bg-[#7a5c45]/10 blur-3xl rounded-full" />

  <div className="relative z-10 max-w-3xl text-center text-[#f3e7d8]">

    <motion.h1
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 1 }}
      viewport={{ once: true }}
      className="text-6xl font-serif mb-14"
    >
      Happy Birthday, Mahreen.
    </motion.h1>

    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3, duration: 1 }}
      viewport={{ once: true }}
      className="space-y-8 text-xl leading-9 text-[#d7c1ab]"
    >

      <p>
        I hope this year brings you
        softer mornings,
        lighter thoughts,
        and moments that feel like peace.
      </p>

      <p>
        I hope you continue becoming
        the person you’re quietly trying to become.
      </p>

      <p>
        And no matter how difficult life gets sometimes...
      </p>

      <p className="text-3xl font-serif text-[#f3e7d8] pt-6">
        I hope you never forget
        how deeply valuable you are.
      </p>

    </motion.div>

    <motion.p
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ delay: 1.2, duration: 1 }}
      viewport={{ once: true }}
      className="mt-20 italic text-[#b89f87]"
    >
      — Roshan
    </motion.p>

  </div>
<div className="absolute top-8 left-8">
  <button
    onClick={() => {
      document
        .getElementById("intro-section")
        ?.scrollIntoView({ behavior: "smooth" });
    }}
    className="px-4 py-2 text-sm rounded-full border border-[#7a5c45]/30 text-[#c8ae96] hover:bg-[#1f1712] transition-all duration-500"
  >
    home ↺
  </button>
</div>
</motion.section>

    </main>
  );
}