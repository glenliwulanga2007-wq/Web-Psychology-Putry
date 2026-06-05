"use client";
import React from "react";
import { ContainerScroll } from "@/components/ui/container-scroll-animation";

export function HeroScrollDemo() {
  return (
    <div className="flex flex-col overflow-hidden pb-12 pt-16" id="hero-scroll-demo">
      <ContainerScroll
        titleComponent={
          <>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-[#5A7A6A] leading-tight select-none">
              Kenali Dirimu, Jaga Kesehatan Mentalmu <br />
              <span className="text-3xl md:text-[5.5rem] font-sans font-bold mt-2 leading-none text-[#7C9E8F] block">
                MindSpace ID
              </span>
            </h1>
          </>
        }
      >
        <img
          src="https://images.unsplash.com/photo-1518241353330-0f7941c2d9b5?q=80&w=1400&auto=format&fit=crop"
          alt="Mindful Forest Path - MindSpace ID"
          className="mx-auto rounded-2xl object-cover h-full w-full object-center select-none"
          draggable={false}
          referrerPolicy="no-referrer"
          id="hero-scroll-image"
        />
      </ContainerScroll>
    </div>
  );
}
