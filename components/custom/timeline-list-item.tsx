import React from "react";

const TimelineListItem = ({ data: { year, yearAcheivements } }: any) => {
  return (
    <div content="px-4 py-1 " className="mb-4">
      <h2 className="mb-2 w-fit rounded-md px-2 py-0.5 font-bold text-neutral-900 shadow-[var(--shadow-aceternity)] dark:text-neutral-100">
        {year}
      </h2>
      <div className="flex flex-col gap-4">
        {yearAcheivements?.map((item: any, index: number) => (
          <div className="pl-4" key={index}>
            <div className="flex items-start gap-2">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="currentColor"
                stroke="none"
                className="tabler-icon tabler-icon-circle-check-filled mt-1 h-4 w-4 text-neutral-500 dark:text-neutral-400"
              >
                <path d="M17 3.34a10 10 0 1 1 -14.995 8.984l-.005 -.324l.005 -.324a10 10 0 0 1 14.995 -8.336zm-1.293 5.953a1 1 0 0 0 -1.32 -.083l-.094 .083l-3.293 3.292l-1.293 -1.292l-.094 -.083a1 1 0 0 0 -1.403 1.403l.083 .094l2 2l.094 .083a1 1 0 0 0 1.226 0l.094 -.083l4 -4l.083 -.094a1 1 0 0 0 -.083 -1.32z"></path>
              </svg>
              <h3 className="text-neutral-600 dark:text-neutral-400">
                {item.title}
              </h3>
            </div>
            <p className="pt-1 pl-6 text-sm text-neutral-400 dark:text-neutral-500">
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TimelineListItem;
