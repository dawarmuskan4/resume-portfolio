import React from "react";

const layout = ({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) => {
  return (
    <main className="relative mx-auto w-screen h-screen px-4 md:px-8  md:pb-10 bg-neutral-900 overflow-hidden flex items-center justify-center">
      {children}
    </main>
  );
};

export default layout;
