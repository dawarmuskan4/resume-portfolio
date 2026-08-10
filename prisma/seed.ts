import { PrismaClient, Prisma } from "../app/generated/prisma";

const prisma = new PrismaClient();

const techList: Prisma.TechListCreateInput[] = [
  {
    name: "HTML",
    image:
      "https://res.cloudinary.com/dho5gjrlr/image/upload/v1747731437/Technology/Tech/HTML_ckrcbq.png",
    type: "Front-End",
  },
  {
    name: "CSS",
    image:
      "https://res.cloudinary.com/dho5gjrlr/image/upload/v1747731442/Technology/Tech/CSS_brd25t.png",
    type: "Front-End",
  },
  {
    name: "JavaScript",
    image:
      "https://res.cloudinary.com/dho5gjrlr/image/upload/v1747730515/Technology/Tech/JS_y0fe7p.png",
    type: "Front-End",
  },
  {
    name: "React",
    image:
      "https://res.cloudinary.com/dho5gjrlr/image/upload/v1747730496/Technology/Tech/React_qwp2ka.png",
    type: "Front-End",
  },
  {
    name: "Next.js",
    image:
      "https://res.cloudinary.com/dho5gjrlr/image/upload/v1747730496/Technology/Tech/Next_y9fprv.png",
    type: "Front-End",
  },
  {
    name: "Vite",
    image:
      "https://res.cloudinary.com/dho5gjrlr/image/upload/v1747730501/Technology/Tech/Vite_gfo9ui.png",
    type: "Front-End",
  },
  {
    name: "React Native",
    image:
      "https://res.cloudinary.com/dho5gjrlr/image/upload/v1747730496/Technology/Tech/React_Native_r2vqof.png",
    type: "Front-End",
  },
  {
    name: "Firebase",
    image:
      "https://res.cloudinary.com/dho5gjrlr/image/upload/v1747730512/Technology/Tech/Firebase_pwz5to.png",
    type: "Database",
  },
  {
    name: "Tailwind CSS",
    image:
      "https://res.cloudinary.com/dho5gjrlr/image/upload/v1747730502/Technology/Tech/Tailwind_j4dezb.png",
    type: "Front-End",
  },
  {
    name: "TypeScript",
    image:
      "https://res.cloudinary.com/dho5gjrlr/image/upload/v1747730503/Technology/Tech/TS_alvewj.png",
    type: "Front-End",
  },
  {
    name: "JavaScript",
    image:
      "https://res.cloudinary.com/dho5gjrlr/image/upload/v1747730515/Technology/Tech/JS_y0fe7p.png",
    type: "Front-End",
  },
  {
    name: "Material UI",
    image:
      "https://res.cloudinary.com/dho5gjrlr/image/upload/v1747730495/Technology/Tech/MUI_cqk7ul.png",
    type: "Front-End",
  },
  {
    name: "Shadcn UI",
    image:
      "https://res.cloudinary.com/dho5gjrlr/image/upload/v1747730499/Technology/Tech/Shadcn_istaox.png",
    type: "Front-End",
  },
  {
    name: "Cursor",
    image:
      "https://res.cloudinary.com/dho5gjrlr/image/upload/v1747730528/Technology/AI/Cursor_npnaez.png",
    type: "AI",
  },
  {
    name: "ChatGPT",
    image:
      "https://res.cloudinary.com/dho5gjrlr/image/upload/v1747730529/Technology/AI/ChatGPT_fkumop.png",
    type: "AI",
  },
  {
    name: "Claude",
    image:
      "https://res.cloudinary.com/dho5gjrlr/image/upload/v1747730530/Technology/AI/Claude_luyrx1.png",
    type: "AI",
  },
  {
    name: "Gemini",
    image:
      "https://res.cloudinary.com/dho5gjrlr/image/upload/v1747730529/Technology/AI/Gemini_xs4gjp.png",
    type: "AI",
  },
  {
    name: "Zustand",
    image:
      "https://res.cloudinary.com/dho5gjrlr/image/upload/v1747730507/Technology/Tech/Zustand_d5jtbp.png",
    type: "Front-End",
  },
  {
    name: "Clerk",
    image:
      "https://res.cloudinary.com/dho5gjrlr/image/upload/v1747740475/Technology/Tech/Clerk_s4ikml.png",
    type: "Front-End",
  },
  {
    name: "Bootstrap",
    image:
      "https://res.cloudinary.com/dho5gjrlr/image/upload/v1747731557/Technology/Tech/Bootstrap_scj1i6.png",
    type: "Front-End",
  },
  {
    name: "WordPress",
    image:
      "https://res.cloudinary.com/dho5gjrlr/image/upload/v1747730504/Technology/Tech/WordPress_wurl3g.png",
    type: "Front-End",
  },
];

const getTechMap = async () => {
  const techList = await prisma.techList.findMany();
  return techList.reduce(
    (acc, tech) => {
      acc[tech.name] = tech.id;
      return acc;
    },
    {} as Record<string, number>
  );
};

export async function main() {
  try {
    for (const t of techList) {
      await prisma.techList.create({ data: t });
    }

    const techMap = await getTechMap();

    const userData: Prisma.UserCreateInput[] = [
      {
        name: "Muskan Dawar",
        email: "dawarmuskan4@gmail.com",
        image: "https://avatars.githubusercontent.com/u/74250926?v=4",
        introduction:
          "Slinging code with React, diving into mobile with React Native (Expo), and obsessed with Next.js. You might've seen my work (or me!) at: United We Care, Cyberfrat, etc.",
        positions: {
          create: [
            {
              name: "Software Engineer",
            },
            {
              name: "Frontend Developer",
            },
            {
              name: "Mobile Developer",
            },
          ],
        },

        experience: {
          create: [
            {
              name: "United We Care",
              position: "Junior Front-End Developer",
              startDate: "October 2023",
              endDate: "April 2025",
              isCurrent: false,
              description:
                "Dove into building cool stuff: chatty AI apps (React Native!), slick mobile experiences, and even smart AI dashboards. Plus, optimized for speed and teamed up with awesome coders!",
              techList: {
                connect: [
                  {
                    id: techMap["React"],
                  },
                  {
                    id: techMap["Next.js"],
                  },
                ],
              },
            },
            {
              name: "Cyberfrat",
              position: "Front-End Developer",
              startDate: "June 2023",
              endDate: "September 2023",
              isCurrent: false,
              description:
                "Transformed a 'meh' WordPress site into a super speedy static one (HTML, CSS, Tailwind CSS!). Then, unleashed my inner builder on cyberfrat.in: dynamic, eye-catching (React, CSS, Bootstrap!), and lightning-fast on any screen.",
              techList: {
                connect: [
                  {
                    id: techMap["HTML"],
                  },
                  {
                    id: techMap["CSS"],
                  },
                  {
                    id: techMap["JavaScript"],
                  },
                  {
                    id: techMap["Bootstrap"],
                  },
                  {
                    id: techMap["WordPress"],
                  },
                ],
              },
            },
          ],
        },
        education: {
          create: [
            {
              institution: "Panipat Institute of Engineering & Technology",
              degree: "B.Tech CSE (AI&DS)",
              startYear: 2020,
              endYear: 2024,
            },
          ],
        },
        about: {
          create: [
            {
              title: "About Me",
              description:
                "Hey there! I'm a Junior Frontend Sorcerer (with 2 years of spellcasting experience!) conjuring up smooth and snazzy user interfaces. My adventures in code involve wielding React, Next.js, and a sprinkle of React Native magic. Ready to see what I can brew up?",
              tools: {
                create: [
                  {
                    title: "My Secret Code Society",
                    description:
                      "Where React, Next.js, React Native (Expo) mingle with HTML, CSS, and JavaScript to create awesome experiences. Tailwind CSS and Shadcn are my go-to style gurus.",
                    cardVariant: "Marquee",
                    techList: {
                      connect: [
                        {
                          id: techMap["React"],
                        },
                        {
                          id: techMap["Next.js"],
                        },
                        {
                          id: techMap["React Native"],
                        },
                        {
                          id: techMap["Tailwind CSS"],
                        },
                        {
                          id: techMap["JavaScript"],
                        },
                        {
                          id: techMap["TypeScript"],
                        },
                        {
                          id: techMap["Firebase"],
                        },
                        {
                          id: techMap["Zustand"],
                        },
                        {
                          id: techMap["Clerk"],
                        },
                        {
                          id: techMap["HTML"],
                        },
                        {
                          id: techMap["CSS"],
                        },
                        {
                          id: techMap["Shadcn UI"],
                        },
                        {
                          id: techMap["Tailwind CSS"],
                        },
                      ],
                    },
                  },
                  {
                    title: "AI Stack",
                    description:
                      "Currently fascinated by AI and how it can make projects extra clever.",
                    cardVariant: "Sparkles",
                    techList: {
                      connect: [
                        {
                          id: techMap["Cursor"],
                        },
                        {
                          id: techMap["ChatGPT"],
                        },
                        {
                          id: techMap["Claude"],
                        },
                        {
                          id: techMap["Gemini"],
                        },
                      ],
                    },
                  },
                ],
              },
            },
          ],
        },
        projects: {
          create: [
            {
              title: "Organization Mobile Application",
              image:
                "https://res.cloudinary.com/dho5gjrlr/image/upload/v1747499466/mobile-app_obwtrs.png",
              type: "mobile",
              description:
                "Experience the future of communication with our cross-platform app. Featuring AI-powered chat, content suggestions, and expert booking, all in one place.",
              techList: {
                connect: [
                  {
                    id: techMap["React Native"],
                  },
                  {
                    id: techMap["Tailwind CSS"],
                  },
                  {
                    id: techMap["Firebase"],
                  },
                  {
                    id: techMap["Zustand"],
                  },
                  {
                    id: techMap["Clerk"],
                  },
                ],
              },
              link: "https://play.google.com/store/apps/details?id=com.UnitedFor.Her&hl=en",
            },
            {
              title: "Programs Webapp",
              image:
                "https://res.cloudinary.com/dho5gjrlr/image/upload/v1747499467/program-webapp_dcabja.png",
              type: "web",
              description:
                "Find and join mentalhealth programs that fit your needs.",
              link: "https://programs.unitedwecare.com/",
              techList: {
                connect: [
                  {
                    id: techMap["Next.js"],
                  },
                  {
                    id: techMap["Tailwind CSS"],
                  },
                  {
                    id: techMap["TypeScript"],
                  },
                  {
                    id: techMap["Zustand"],
                  },
                  {
                    id: techMap["Shadcn UI"],
                  },
                ],
              },
            },
            {
              title: "User Dashboard",
              image:
                "https://res.cloudinary.com/dho5gjrlr/image/upload/v1747499467/user-dashboard_wgduf0.png",
              type: "web",
              description:
                "Find and join mentalhealth programs that fit your needs.",
              link: "https://programs.unitedwecare.com/",
              techList: {
                connect: [
                  {
                    id: techMap["Next.js"],
                  },
                  {
                    id: techMap["Tailwind CSS"],
                  },
                  {
                    id: techMap["TypeScript"],
                  },
                  {
                    id: techMap["Zustand"],
                  },
                  {
                    id: techMap["Shadcn UI"],
                  },
                ],
              },
            },
            {
              title: "AI Chat application",
              image:
                "https://res.cloudinary.com/dho5gjrlr/image/upload/v1747499467/ai-app_oac2kg.png",
              type: "web",
              description:
                "An LLM powered AI chat application trained on mental health data.",
              link: "https://chat.asksam.com.au/",
              techList: {
                connect: [
                  {
                    id: techMap["Next.js"],
                  },
                  {
                    id: techMap["Tailwind CSS"],
                  },
                  {
                    id: techMap["TypeScript"],
                  },
                  {
                    id: techMap["Zustand"],
                  },
                  {
                    id: techMap["Shadcn UI"],
                  },
                  {
                    id: techMap["Firebase"],
                  },
                  {
                    id: techMap["Clerk"],
                  },
                ],
              },
            },
            {
              title: "Community Platform",
              image:
                "https://res.cloudinary.com/dho5gjrlr/image/upload/v1747499494/community-webapp_pxbmpz.png",
              type: "web",
              description:
                "A community platform for mental health professionals to connect with each other.",
              link: "https://community.unitedwecare.com/community",
              techList: {
                connect: [
                  {
                    id: techMap["Next.js"],
                  },
                  {
                    id: techMap["Tailwind CSS"],
                  },
                  {
                    id: techMap["TypeScript"],
                  },
                  {
                    id: techMap["Zustand"],
                  },
                  {
                    id: techMap["Shadcn UI"],
                  },
                ],
              },
            },
          ],
        },
      },
    ];

    for (const u of userData) {
      await prisma.user.upsert({
        where: { email: u.email },
        update: {},
        create: u,
      });
    }
  } catch (error) {
    console.error("🔥 Seeding error:", error);
  } finally {
    await prisma.$disconnect();
  }
}

main();
