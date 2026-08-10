import React from "react";
import SectionHeading from "./section-heading";
import VerticalListItem from "./vertical-list-item";
import GridListItem from "./grid-list-item";
import { cn } from "@/lib/utils";
import ProjectCard from "./project-card";
import TimelineListItem from "./timeline-list-item";

const PageSection = ({ title, variant, data, className }: any) => {


  const renderItems = () => {
    switch (variant) {
      case "list":
        return (
          <div className="flex flex-col gap-10 pt-10">
            {data?.map((item: any, index: number) => (
              <VerticalListItem key={item?.id} data={item} index={index + 1} />
            ))}
          </div>
        );
      case "card":
        return (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 py-10">
            {data?.map((item: any) => (
              <GridListItem key={item?.id} data={item} />
            ))}
          </div>
        );
      case "projects":
        return (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 py-10">
            {data?.map((item: any) => (
              <ProjectCard key={item?.id} data={item} />
            ))}
          </div>
        );
      case "timeline":
        return <TimelineListItem />;
      case "default":
        return (
          <div className="flex flex-col gap-10 pt-10">
            {data?.map((item: any, index: number) => (
              <VerticalListItem key={item?.id} data={item} index={index + 1} />
            ))}
          </div>
        );
    }
  };
  return (
    <section
      className={cn(
        "shadow-section-inset-dark my-4 border-t border-neutral-100 px-4 py-6 dark:border-neutral-800 mt-22",
        className
      )}
    >
      <SectionHeading value={title} />

      {renderItems()}
    </section>
  );
};

export default PageSection;
