import React from "react";

export interface ProgressProps extends React.HTMLAttributes<HTMLDivElement> {
  value: number;
  max?: number;
  variant?: "primary" | "success" | "warning" | "danger";
  size?: "sm" | "md" | "lg";
  showLabel?: boolean;
  animated?: boolean;
  striped?: boolean;
}

const Progress = React.forwardRef<HTMLDivElement, ProgressProps>(
  (
    {
      value,
      max = 100,
      variant = "primary",
      size = "md",
      showLabel = false,
      animated = false,
      striped = false,
      className = "",
      ...props
    },
    ref,
  ) => {
    const percentage = Math.min(Math.max((value / max) * 100, 0), 100);

    const variantStyles = {
      primary: "bg-blue-600",
      success: "bg-green-600",
      warning: "bg-yellow-500",
      danger: "bg-red-600",
    };

    const sizeStyles = {
      sm: "h-1",
      md: "h-2",
      lg: "h-4",
    };

    return (
      <div
        ref={ref}
        className={`w-full bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden ${sizeStyles[size]} ${className}`}
        {...props}
      >
        <div
          className={`
            ${variantStyles[variant]} rounded-full h-full transition-all duration-300
            ${animated ? "animate-pulse" : ""}
            ${striped ? "bg-linear-to-r from-transparent via-white to-transparent bg-opacity-25" : ""}
          `}
          style={{ width: `${percentage}%` }}
        />
        {showLabel && (
          <div className="text-xs font-semibold text-center text-gray-700 dark:text-gray-300 mt-1">
            {Math.round(percentage)}%
          </div>
        )}
      </div>
    );
  },
);

Progress.displayName = "Progress";

export default Progress;
