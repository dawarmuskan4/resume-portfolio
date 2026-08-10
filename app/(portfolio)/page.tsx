import DownloadCVButton from "@/components/custom/download-cv-button";
import GetInTouch from "@/components/custom/get-in-touch";
import PageHeading from "@/components/custom/page-heading";
import PageSection from "@/components/custom/section";

import { ContainerTextFlip } from "@/components/ui/container-text-flip";
import prisma from '../../lib/prisma'

export default async function Home() {
  const user = await prisma.user.findUnique({
    where: {
      email: "dawarmuskan4@gmail.com",
    }
  });

 // console.log(user);

  const userDetails = await prisma.user.findUnique({
    where: { id: user?.id },
    include: {
      experience: {
        include: {
          techList: {
            include: {
              projects: true,
            }
          },
        }
      },
      education: true,
      positions: true,
    },
  })

 //console.log(userDetails);

  return (

    <div className="pt-10 lg:pt-20">
      <PageHeading
        title={user?.name}
        titleChildren={userDetails?.positions ?
          (<div className="text-secondary relative order-first mx-4 my-2 flex w-fit items-center justify-center overflow-hidden rounded-md px-1 py-1 text-sm  sm:order-last sm:mx-0 sm:mb-0 ">

            <ContainerTextFlip
              words={userDetails?.positions.map((position) => position.name)}
              className="shadow-none"
            />

          </div>)

          : null
        }
        description={userDetails?.introduction}
      >
        {/* <DownloadCVButton /> */}

      </PageHeading>

      {/* EXPERIENCE */}
      <PageSection
        title={"Worked at these firms"}
        variant={"list"}
        data={userDetails?.experience}
        className="md:pt-20"
      />


      {/* EDUCATION */}
      <PageSection
        title={"Got my knowledge here"}
        variant={"list"}
        data={userDetails?.education}
        className="md:pt-20"
      />


      {/* CONTACT */}
      <GetInTouch />
    </div>

  );
}
