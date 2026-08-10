"use client";

import React, { useEffect, useMemo } from "react";
import {
  CardContainer,
  CardDescription,
  CardSkeletonContainer,
  CardTitle,
  OpenAILogo,
  Sparkles,
} from "./feature-animated-card";
import { Card } from "./feature-animated-card";
import { IconCloud } from "../magicui/icon-cloud";
import { animate } from "motion";
import Image from "next/image";
import { Marquee } from "../magicui/marquee";

const GridListItem = ({
  data: { title, description, techList, cardVariant },
}: any) => {
  const scale = [1, 1.1, 1];
  const transform = ["translateY(0px)", "translateY(-4px)", "translateY(0px)"];
  const sequence = techList.map((_: any, index: number) => [
    `.circle-${index + 1}`,
    { scale, transform },
    { duration: 0.8 },
  ]);

  useEffect(() => {
    if (!techList?.length) return;

    const sequence = techList.map((_: any, index: number) => [
      `.circle-${index + 1}`,
      { scale, transform },
      { duration: 0.8 },
    ]);

    animate(sequence, {
      repeat: Infinity,
      repeatDelay: 1,
    });
  }, [sequence]);

  // const techList = useMemo(() =>{
  //   return stack.filter()
  // },[stack])

  //console.log("stack =======>", stack);

  const firstRow = techList.slice(0, techList.length / 2);
  const secondRow = techList.slice(techList.length / 2);

  return (
    <Card className="px-0 pb-0">
      <CardSkeletonContainer className="md:h-[15rem]">
        {cardVariant === "Sparkles" ? (
          <div className="p-8 overflow-hidden h-full relative flex items-center justify-center">
            <div className="flex flex-row shrink-0 justify-center items-center gap-4">
              {techList.map((item: any, index: number) => (
                <CardContainer
                  className={`h-12 w-12 circle-${index + 1}`}
                  key={item.id}
                >
                  <Image
                    src={item.image}
                    alt={item.name}
                    width={40}
                    height={40}
                    className="rounded-full"
                  />
                </CardContainer>
              ))}
            </div>

            <div className="h-20 w-px absolute top-20 m-auto z-40 bg-gradient-to-b from-transparent via-cyan-500 to-transparent animate-move">
              <div className="w-10 h-32 top-1/2 -translate-y-1/2 absolute -left-10">
                <Sparkles />
              </div>
            </div>
          </div>
        ) : (
          <div className="relative flex w-full flex-col items-center justify-center overflow-hidden">
            <Marquee className="[--duration:20s]">
              {firstRow.map((tech: any) => (
                <div
                  key={tech.id}
                  className="flex items-center gap-2 px-3 py-2 rounded-lg border border-slate-600"
                >
                  <Image
                    src={tech.image}
                    width={100}
                    height={100}
                    alt=""
                    className="w-[20px] h-[20px] rounded-full"
                  />
                  <p className="text-xs">{tech.name}</p>
                </div>
              ))}
            </Marquee>
            <Marquee reverse className="[--duration:12s]">
              {secondRow.map((tech: any) => (
                <div
                  key={tech.id}
                  className="flex items-center gap-2 px-3 py-2 rounded-lg border border-slate-600"
                >
                  <Image
                    src={tech.image}
                    width={100}
                    height={100}
                    alt=""
                    className="w-[20px] h-[20px] rounded-full"
                  />
                  <p className="text-xs">{tech.name}</p>
                </div>
              ))}
            </Marquee>
            <Marquee className="[--duration:10s]">
              {firstRow.map((tech: any) => (
                <div
                  key={tech.id}
                  className="flex items-center gap-2 px-3 py-2 rounded-lg border border-slate-600"
                >
                  <Image
                    src={tech.image}
                    width={100}
                    height={100}
                    alt=""
                    className="w-[20px] h-[20px] rounded-full"
                  />
                  <p className="text-xs">{tech.name}</p>
                </div>
              ))}
            </Marquee>
            <Marquee reverse className="[--duration:20s]">
              {secondRow.map((tech: any) => (
                <div
                  key={tech.id}
                  className="flex items-center gap-2 px-3 py-2 rounded-lg border border-slate-600"
                >
                  <Image
                    src={tech.image}
                    width={100}
                    height={100}
                    alt=""
                    className="w-[20px] h-[20px] rounded-full"
                  />
                  <p className="text-xs">{tech.name}</p>
                </div>
              ))}
            </Marquee>
            <Marquee className="[--duration:15s]">
              {firstRow.map((tech: any) => (
                <div
                  key={tech.id}
                  className="flex items-center gap-2 px-3 py-2 rounded-lg border border-slate-600"
                >
                  <Image
                    src={tech.image}
                    width={100}
                    height={100}
                    alt=""
                    className="w-[20px] h-[20px] rounded-full"
                  />
                  <p className="text-xs">{tech.name}</p>
                </div>
              ))}
            </Marquee>
            <Marquee reverse className="[--duration:18s]">
              {secondRow.map((tech: any) => (
                <div
                  key={tech.id}
                  className="flex items-center gap-2 px-3 py-2 rounded-lg border border-slate-600"
                >
                  <Image
                    src={tech.image}
                    width={100}
                    height={100}
                    alt=""
                    className="w-[20px] h-[20px] rounded-full"
                  />
                  <p className="text-xs">{tech.name}</p>
                </div>
              ))}
            </Marquee>

            {/* <div className="pointer-events-none absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r from-background"></div> */}
            {/* <div className="pointer-events-none absolute inset-y-0 right-0 w-1/4 bg-gradient-to-l from-background"></div> */}
          </div>
        )}
      </CardSkeletonContainer>
      <div className="p-8">
        <CardTitle>{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </div>
    </Card>
  );
};

export default GridListItem;
