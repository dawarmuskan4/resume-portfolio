import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import { ScrollArea } from '@/components/ui/scroll-area';
import prisma from '@/lib/prisma';
import Image from 'next/image';
import React from 'react'

const StudioPage = async () => {
  const userData = await prisma.user.findUnique({
    where: {
      email: "dawarmuskan4@gmail.com",
    },
    include: {
      education: true,
      experience: {
        include: {
          techList: true,
        }
      },
      projects: {
        include: {
          techList: true,
        }
      },
      about: {
        include: {
          tools: {
            include: {
              techList: true,
            }
          },
          
          
        }
      },
    
    }
  });

  const techList = await prisma.techList.findMany();

 // console.log("userData =========> ", userData)

  /*let techList = userData?.experience?.map((exp) => exp.techList).flat() || [];
  techList = techList.concat(userData?.projects?.map((project) => project.techList).flat() || []);
  techList = techList.concat(userData?.about[0]?.tools.map((tool) => tool.techList).flat() || []);
  techList = techList.filter((tech, index, self) =>
    index === self.findIndex((t) => t.id === tech.id)
  );*/

  const calculateExperience = (startDate: string, endDate: string) => {
    const start = new Date(startDate);
    const end = new Date(endDate);
    const diffTime = Math.abs(end.getTime() - start.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    const diffYears = Math.floor(diffDays / 365);
    const diffMonths = Math.floor((diffDays % 365) / 30);
    if (diffYears > 0) {
      return `${diffYears} years ${diffMonths} months`;
    } else {
      return `${diffMonths} months`;
    }
  }

  const totalExperienceYears = userData?.experience?.reduce((totalMonths, exp) => {
    const start = new Date(`${exp.startDate} 01`);
    const end = exp.isCurrent ? new Date() : new Date(`${exp.endDate} 01`);

    const yearsDiff = end.getFullYear() - start.getFullYear();
    const monthsDiff = end.getMonth() - start.getMonth();

    const months = yearsDiff * 12 + monthsDiff;

    return totalMonths + Math.max(0, months); // prevent negative durations
  }, 0) || 0;

  //const totalExperience = (totalExperienceYears / 12).toFixed(1);
  const years = Math.floor(totalExperienceYears / 12);
  const months = totalExperienceYears % 12;

 
  //console.log("Tech List: ", techList);



  const totalEducationYears = userData?.education?.reduce((acc, edu) => {


    const years = edu.endYear - edu.startYear;
    return acc + years;
  }, 0);

  return (
    <ScrollArea className='h-full p-0'>
    <div className='space-y-6 p-6 xl:p-12'>
      <h1 className='text-4xl font-bold'>Hi, <br /><span className='text-5xl bg-radial-[at_50%_75%] from-sky-200 via-blue-400 to-indigo-900 to-90% inline-block text-transparent bg-clip-text'>{userData?.name}</span></h1>
      <div className='grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 my-12'>

        <Card className='rounded-3xl'>
          <CardHeader>
            <CardTitle className='space-y-3'>
              <h2 className='text-3xl font-bold text-indigo-500'>{totalEducationYears} years</h2>
              <p className='text-sm text-gray-400'>{userData?.education?.length} Institution(s)</p>
            </CardTitle>
          </CardHeader>
          <CardContent className='my-auto'>
            {/* <p>{userData?.education?.map((edu) => edu.institution)}</p> */}
            {
              userData?.education?.map((edu) => (
                <div key={edu.id} className='space-y-2 border border-gray-700 px-3 py-4 rounded-2xl mb-2'>
                  <h3 className='text-lg font-bold'>{edu.institution}</h3>
                  <p className='text-sm text-gray-500'>{edu.degree}</p>
                </div>
              ))
            }
          </CardContent>
        </Card>


        <Card className='rounded-3xl'>
          <CardHeader>
            <CardTitle className='space-y-3'>
              <h2 className='text-3xl font-bold text-green-600'>{years} years {months} months</h2>
              <p className='text-sm text-gray-400'>{userData?.experience?.length} Companies</p>
            </CardTitle>
          </CardHeader>
          <CardContent className='my-auto'>
            {userData?.experience?.map((exp) => (
              <div key={exp.id} className='space-y-2 border border-gray-700 px-3 py-4 rounded-2xl mb-2'>
                <h3 className='text-xl font-bold'>{exp.name} <span className='text-sm text-gray-500'>{calculateExperience(exp.startDate, exp.endDate)}</span></h3>
                <p className='text-sm text-gray-500'>{exp.position}</p>
              </div>
            ))}
          </CardContent>
        </Card>


        <Card className='rounded-3xl'>
          <CardHeader>
            <CardTitle className='space-y-3'>
              <h2 className='text-3xl font-bold text-yellow-400'>{userData?.projects?.length} Projects</h2>
              <p className='text-sm text-gray-400'>{userData?.projects?.length} Projects</p>
            </CardTitle>
          </CardHeader>
          <CardContent className='my-auto'>
            <Carousel className='w-[80%] mx-auto'>
              <CarouselContent>
                {userData?.projects?.map((project) => (
                  <CarouselItem key={project.id} className='aspect-video flex items-center justify-center'>
                    <div className='space-y-2 border border-gray-700 px-3 py-4 rounded-2xl'>
                      <span className="capitalize inline-flex items-center rounded-full bg-pink-400/10 px-2 py-1 text-xs font-medium text-pink-400 ring-1 ring-pink-400/20 ring-inset">
                        {project.type}
                      </span>
                      <h3 className='text-base font-bold'>{project.title}</h3>
                      <p className='text-sm text-gray-500'>{project.description}</p>
                      
                    </div>
                  </CarouselItem>

                ))}
              </CarouselContent>
              <CarouselPrevious />
              <CarouselNext />
            </Carousel>
          </CardContent>
        </Card>



        <Card className='rounded-3xl'>
          <CardHeader>
            <CardTitle className='space-y-3'>
              <h2 className='text-3xl font-bold text-teal-500'>{techList.length} Technologies</h2>
              <p className='text-sm text-gray-400'>{techList.length} Technologies</p>
            </CardTitle>
          </CardHeader>
          <CardContent className='my-auto'>
            <div className='flex flex-wrap gap-2'>
              {techList.map((tech) => (
                <div key={tech.id} className='border border-gray-700 px-3 py-2 rounded-4xl flex items-center gap-2'>
                  <Image src={tech.image} alt={tech.name} width={30} height={30} className='rounded-full' />
                  <h3 className='text-xs font-bold pr-2'>{tech.name}</h3>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>




    </div>
    </ScrollArea>
  )
}

export default StudioPage