import PageHeading from "@/components/custom/page-heading";
import PageSection from "@/components/custom/section";
import prisma from "@/lib/prisma";
import React from "react";

const AboutPage = async () => {
  const user = await prisma.user.findUnique({
    where: {
      email: "dawarmuskan4@gmail.com",
    }
  });

  const userAboutDetails = await prisma.user.findUnique({
    where: { id: user?.id },
    include: {
      about: {
        include: {
          tools: {
            include: {
              techList: true,
            }
          },
          techList: true,
        }
      }
    },
  })

  const tools = userAboutDetails?.about[0]?.tools;
  
  return (
    <div className="py-10">
      <PageHeading
        title={userAboutDetails?.about[0]?.title}
        description={userAboutDetails?.about[0]?.description}
      />

      <PageSection
        title={"My Digital Toolkit 🧰"}
        variant={"card"}
        data={tools}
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
