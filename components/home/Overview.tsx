"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

// locals
import { overviewCards as initialOverviewCards } from "@/constants/about";
import { homeImages } from "@/public/images";
import { calculateTotalExperience } from "@/lib/utils";

// partials
import { OverviewCard } from "@/partials";

export default function Overview() {
  const [cards, setCards] = useState(initialOverviewCards);

  useEffect(() => {
    setCards((prevCards) =>
      prevCards.map((card) =>
        card.title === "Experience"
          ? { ...card, value: calculateTotalExperience() }
          : card
      )
    );
  }, []);

  return (
    <section className="flex items-center flex-col gap-5 lg:flex-row lg:gap-10">
      <Image
        src={homeImages.me}
        alt="me"
        width={500}
        height={500}
        className="rounded-xl h-96 lg:h-[400px] w-auto object-cover"
      />
      <div className="flex flex-col gap-5 lg:flex-col-reverse">
        <p>
          A passionate Full-Stack Developer with expertise in creating dynamic
          and scalable web applications using the MERN stack, PostgreSQL, and
          Next.js. I excel in crafting intuitive user experiences, integrating
          APIs, and optimizing performance for modern web solutions. <br />
          <br />
          Driven by innovation and collaboration, I’m eager to transform ideas
          into impactful digital products. Let’s connect and turn your vision
          into reality!
        </p>

        <div className="flex flex-wrap gap-5 justify-evenly lg:justify-normal">
          {cards.map(({ Icon, title, value, href }) => (
            <OverviewCard
              key={title}
              Icon={Icon}
              title={title}
              value={value}
              href={href}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

