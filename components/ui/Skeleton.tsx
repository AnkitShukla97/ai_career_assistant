import React from "react";

export interface SkeletonProps extends React.HTMLAttributes<HTMLDivElement> {
  width?: string | number;
  height?: string | number;
  circle?: boolean;
  count?: number;
}

const Skeleton = React.forwardRef<HTMLDivElement, SkeletonProps>(
  (
    {
      width = "100%",
      height = "1rem",
      circle = false,
      count = 1,
      className = "",
      ...props
    },
    ref,
  ) => {
    const widthStyle = typeof width === "number" ? `${width}px` : width;
    const heightStyle = typeof height === "number" ? `${height}px` : height;

    return (
      <>
        {Array.from({ length: count }).map((_, index) => (
          <div
            key={index}
            ref={index === 0 ? ref : null}
            className={`
              bg-linear-to-r from-gray-200 to-gray-100 dark:from-gray-700 dark:to-gray-600
              animate-pulse
              ${circle ? "rounded-full" : "rounded-lg"}
              ${index > 0 ? "mt-2" : ""}
              ${className}
            `}
            style={{
              width: widthStyle,
              height: heightStyle,
            }}
            {...props}
          />
        ))}
      </>
    );
  },
);

Skeleton.displayName = "Skeleton";

export default Skeleton;
