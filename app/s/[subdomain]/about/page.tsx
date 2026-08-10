import PageHeading from "@/components/custom/page-heading";
import PageSection from "@/components/custom/section";
import React from "react";

const techStackData = [
  {
    id: "ts1",
    name: "Tech Stack",
    title: "My Secret Code Society",
    description:
      "Where React, Next.js, React Native (Expo) mingle with HTML, CSS, and JavaScript to create awesome experiences. Tailwind CSS and Shadcn are my go-to style gurus.",
    cardVariant: "Grid",
    stack: [
      {
        id: "ts001",
        name: "React",
        imgPath: "/TECH/React.svg",
      },
      {
        id: "ts002",
        name: "Next.js",
        imgPath: "/TECH/Next.js.svg",
      },
      {
        id: "ts003",
        name: "Tailwind CSS",
        imgPath: "/TECH/Tailwind CSS.svg",
      },
      {
        id: "ts004",
        name: "TypeScript",
        imgPath: "/TECH/TypeScript.svg",
      },
      {
        id: "ts005",
        name: "JavaScript",
        imgPath: "/TECH/JavaScript.svg",
      },
      {
        id: "ts006",
        name: "Zustand",
        imgPath: "/TECH/Zustand.svg",
      },
      {
        id: "ts007",
        name: "Redux",
        imgPath: "/TECH/Redux.svg",
      },
      {
        id: "ts008",
        name: "React Native (Expo)",
        imgPath: "/TECH/React.svg",
      },
      {
        id: "ts009",
        name: "HTML",
        imgPath: "/TECH/HTML5.svg",
      },
      {
        id: "ts010",
        name: "CSS",
        imgPath: "/TECH/CSS3.svg",
      },
    ],
  },
  {
    id: "ts2",
    name: "AI Stack",
    title: "Tinkering with Tomorrow's Tech",
    description:
      "Currently fascinated by AI and how it can make projects extra clever.",
    cardVariant: "Sparkles",
    stack: [
      {
        id: "ts001",
        name: "Claude",
        imgPath: "/AI/claude.webp",
      },
      {
        id: "ts002",
        name: "Gemini",
        imgPath: "/AI/gemini.png",
      },
      {
        id: "ts003",
        name: "Cursor",
        imgPath: "/AI/cursor.png",
      },
      {
        id: "ts004",
        name: "OpenAI",
        imgPath: "/AI/gpt-35.webp",
      },
    ],
  },
];

const AboutPage = () => {
  return (
    <div className="py-10">
      <PageHeading
        title={"About Me"}
        description={
          "Hey there! I'm a Junior Frontend Sorcerer (with 2 years of spellcasting experience!) conjuring up smooth and snazzy user interfaces. My adventures in code involve wielding React, Next.js, and a sprinkle of React Native magic. Ready to see what I can brew up?"
        }
      />

      <PageSection
        title={"My Digital Toolkit 🧰"}
        variant={"card"}
        data={techStackData}
      />

      {/* <Card>
        <CardSkeletonContainer>
          <Skeleton />
        </CardSkeletonContainer>
        <CardTitle>My AI Stack</CardTitle>
        <CardDescription>
          A card that showcases a set of AI tools that I use to create a
          product.
        </CardDescription>
      </Card> */}
    </div>
  );
};

export default AboutPage;
