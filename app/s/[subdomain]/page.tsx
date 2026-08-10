import DownloadCVButton from "@/components/custom/download-cv-button";
import GetInTouch from "@/components/custom/get-in-touch";
import PageHeading from "@/components/custom/page-heading";
import PageSection from "@/components/custom/section";

import { ContainerTextFlip } from "@/components/ui/container-text-flip";

const words = [
  "Frontend Developer",
  "Web Developer",
  "Mobile Developer",
];


const experienceData = [
  {
    id: "exp1",
    institution: "United We Care",
    position: "Junior Front-End Developer",
    duration: "October 2023 - April 2025",
    description:
      "Dove into building cool stuff: chatty AI apps (React Native!), slick mobile experiences, and even smart AI dashboards. Plus, optimized for speed and teamed up with awesome coders!",
    techList: ["React", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS"],
  },
  {
    id: "exp2",
    institution: "Cyberfrat",
    position: "Front-End Intern",
    duration: "June 2023 - September 2023",
    description:
      "Transformed a 'meh' WordPress site into a super speedy static one (HTML, CSS, Tailwind CSS!). Then, unleashed my inner builder on cyberfrat.in: dynamic, eye-catching (React, CSS, Bootstrap!), and lightning-fast on any screen.",
    techList: ["HTML5", "CSS3", "Bootstrap", "JavaScript", "WordPress"],
  },
];

const educationData = [
  {
    id: "edu1",
    institution: "Panipat Institute of Engineering & Technology",
    position: "B.Tech CSE (AI&DS)",
    duration: "2020 - 2024",
  },

];


export default async function Home({ params }: any) {
const itemId = params.subdomain;


  //console.log("params========>", itemId)

  return (

    <div className="pt-10 lg:pt-20">
      <PageHeading
        title={"Muskan Dawar"}
        titleChildren={
          <div className="text-secondary relative order-first mx-4 my-2 flex w-fit items-center justify-center overflow-hidden rounded-md px-1 py-1 text-sm shadow-sm sm:order-last sm:mx-0 sm:mb-0 ">

            <ContainerTextFlip
              words={words}
              className="dark:shadow-none"
            />

          </div>
        }
        description={"Slinging code with React, diving into mobile with React Native (Expo), and obsessed with Next.js. You might've seen my work (or me!) at: United We Care, Cyberfrat, etc."}
      >
        {/* <DownloadCVButton /> */}

      </PageHeading>

      {/* EXPERIENCE */}
      <PageSection
        title={"Worked at these firms"}
        variant={"list"}
        data={experienceData}
        className="md:pt-20"
      />


      {/* EDUCATION */}
      <PageSection
        title={"Got my knowledge here"}
        variant={"list"}
        data={educationData}
        className="md:pt-20"
      />


      {/* CONTACT */}
      <GetInTouch />
    </div>

  );
}
