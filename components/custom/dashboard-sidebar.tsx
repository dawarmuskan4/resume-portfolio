"use client";
import React, { useState } from "react";
import { Sidebar, SidebarBody, SidebarLink } from "../ui/sidebar";
import {
  IconBox,
  IconBrandReactNative,
  IconBrandTabler,
  IconBriefcase2,
  IconLogout2,
  IconUserBolt,
} from "@tabler/icons-react";
import {  motion } from "motion/react";
import { cn } from "@/lib/utils";

import Cookies from "js-cookie";
import { useRouter } from "next/navigation";


export function DashboardSidebar({ children }: { children: React.ReactNode }) {
  const links = [
    {
      label: "Dashboard",
      href: "/studio",
      icon: (
        <IconBrandTabler className="h-5 w-5 shrink-0 text-neutral-700 dark:text-neutral-200" />
      ),
    },
    {
      label: "Profile",
      href: "/studio/profile",
      icon: (
        <IconUserBolt className="h-5 w-5 shrink-0 text-neutral-700 dark:text-neutral-200" />
      ),
    },
    {
      label: "Technologies",
      href: "/studio/technologies",
      icon: (
        <IconBrandReactNative className="h-5 w-5 shrink-0 text-neutral-700 dark:text-neutral-200" />
      ),
    },
    {
      label: "Experience",
      href: "/studio/experience",
      icon: (
        <IconBriefcase2 className="h-5 w-5 shrink-0 text-neutral-700 dark:text-neutral-200" />
      ),
    },
    {
      label: "Projects",
      href: "/studio/projects",
      icon: (
        <IconBox className="h-5 w-5 shrink-0 text-neutral-700 dark:text-neutral-200" />
      ),
    },
    // {
    //   label: "Settings",
    //   href: "/studio/settings",
    //   icon: (
    //     <IconSettings className="h-5 w-5 shrink-0 text-neutral-700 dark:text-neutral-200" />
    //   ),
    // }
  ];
  const [open, setOpen] = useState(false);

  const router = useRouter();

  const handleLogout = () => {
    fetch("/api/sign-out", {
      method: "GET",
    }).then(() => {
     // console.log("Logged out");
      router.push("/sign-in");
    });
  }
  return (
    <div
      className={cn(
        "mx-auto flex w-screen flex-1 flex-col overflow-hidden rounded-md border border-neutral-200 bg-gray-100 md:flex-row dark:border-neutral-700 dark:bg-neutral-800",
        "h-screen", // for your use case, use `h-screen` instead of `h-[60vh]`
      )}
    >
      <Sidebar open={open} setOpen={setOpen} animate={true}>
        <SidebarBody className="justify-between gap-10">
          <div className="flex flex-1 flex-col overflow-x-hidden overflow-y-auto">
            <>
              <Logo open={open} />
            </>
            <div className="mt-8 flex flex-col gap-2">
              {links.map((link, idx) => (
                <SidebarLink key={idx} link={link} />
              ))}
              {/* <SignOutButton>
                <p className="flex items-center justify-start gap-2  group/sidebar py-2 cursor-pointer">
                  <IconArrowLeft className="h-5 w-5 shrink-0 text-neutral-700 dark:text-neutral-200" />

                  <motion.span
                    animate={{
                      display: (open ? "inline-block" : "none"),
                      opacity: (open ? 1 : 0)
                    }}
                    className="text-neutral-700 dark:text-neutral-200 text-sm group-hover/sidebar:translate-x-1 transition duration-150 whitespace-pre inline-block !p-0 !m-0"
                  >
                    Logout
                  </motion.span>

                </p>
              </SignOutButton> */}
            </div>
          </div>
          <div>
            <p className="flex items-center justify-start gap-2  group/sidebar py-2 cursor-pointer" onClick={handleLogout}>
              <IconLogout2 className="h-5 w-5 shrink-0 text-neutral-700 dark:text-neutral-200" />

              <motion.span
                animate={{
                  display: (open ? "inline-block" : "none"),
                  opacity: (open ? 1 : 0)
                }}
                className="text-neutral-700 dark:text-neutral-200 text-sm group-hover/sidebar:translate-x-1 transition duration-150 whitespace-pre inline-block !p-0 !m-0"
              >
                Logout
              </motion.span>

            </p>
          </div>
        </SidebarBody>
      </Sidebar>
      {children}
    </div>
  );
}
export const Logo = ({ open }: { open: boolean }) => {
  return (
    <a
      href="#"
      className="relative z-20 flex items-center space-x-2 py-1 text-sm font-normal text-black px-2"
    >
      <div className="h-5 w-6 shrink-0 rounded-tl-lg rounded-tr-sm rounded-br-lg rounded-bl-sm bg-black dark:bg-white" />

      <motion.span
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="font-medium whitespace-pre text-black dark:text-white text-xl"
      >
        My Portfolio
      </motion.span>



    </a>
  );
};
export const LogoIcon = () => {
  return (
    <a
      href="#"
      className="relative z-20 flex items-center space-x-2 py-1 text-sm font-normal text-black"
    >
      <div className="h-5 w-6 shrink-0 rounded-tl-lg rounded-tr-sm rounded-br-lg rounded-bl-sm bg-black dark:bg-white" />
    </a>
  );
};