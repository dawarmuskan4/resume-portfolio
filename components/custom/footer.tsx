import { IconBrandGithub, IconBrandLinkedin } from "@tabler/icons-react";
import React from "react";

const LayoutFooter = () => {
  return (
    <div className="dark:bg-neutral-900 py-4 px-8 max-w-4xl mx-auto w-full shadow-section-inset-dark border-t border-x border-950/5 dark:border-neutral-800 flex items-center justify-between gap-3 text-neutral-600">
      <h5 className="text-sm font-medium ">Muskan Dawar</h5>

      <div className="flex items-center gap-4">
        <a
          href="https://www.linkedin.com/in/dawarmuskan4/"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-neutral-500 transition-colors delay-75 duration-100 ease-in"
        >
          <IconBrandLinkedin />
        </a>

        <a
          href="https://github.com/dawarmuskan4"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-neutral-500 transition-colors delay-75 duration-100 ease-in"
        >
          <IconBrandGithub />
        </a>
      </div>
    </div>
  );
};

export default LayoutFooter;
