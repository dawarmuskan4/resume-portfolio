import LayoutFooter from "@/components/custom/footer";
import NavbarComponent from "@/components/custom/navbar-component";
import React from "react";

const layout = ({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) => {
  return (
    <>
      <main className="relative mx-auto h-full w-full max-w-4xl pt-0  min-h-screen px-4 md:px-8  md:pb-10 dark:bg-neutral-900">
        <NavbarComponent />
        <div className="absolute top-0 left-0 h-full w-4 border-x border-x-(--pattern-fg) bg-[image:repeating-linear-gradient(315deg,_var(--pattern-fg)_0,_var(--pattern-fg)_1px,_transparent_0,_transparent_50%)] bg-[size:10px_10px] bg-fixed md:w-8" />
        {children}
        <div className="absolute top-0 right-0 h-full w-4 border-x border-x-(--pattern-fg) bg-[image:repeating-linear-gradient(315deg,_var(--pattern-fg)_0,_var(--pattern-fg)_1px,_transparent_0,_transparent_50%)] bg-[size:10px_10px] bg-fixed md:w-8" />
      </main>
      <LayoutFooter />
    </>
  );
};

export default layout;
