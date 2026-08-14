import React from "react";

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "primary" | "secondary" | "success" | "danger" | "warning" | "info";
  size?: "sm" | "md" | "lg";
  children: React.ReactNode;
  onRemove?: () => void;
}

const Badge = React.forwardRef<HTMLSpanElement, BadgeProps>(
  (
    {
      variant = "primary",
      size = "md",
      className = "",
      onRemove,
      children,
      ...props
    },
    ref,
  ) => {
    const variantStyles = {
      primary: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200",
      secondary:
        "bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200",
      success:
        "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
      danger: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200",
      warning:
        "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200",
      info: "bg-cyan-100 text-cyan-800 dark:bg-cyan-900 dark:text-cyan-200",
    };

    const sizeStyles = {
      sm: "px-2.5 py-0.5 text-xs font-semibold",
      md: "px-3 py-1 text-sm font-semibold",
      lg: "px-4 py-1.5 text-base font-semibold",
    };

    return (
      <span
        ref={ref}
        className={`
          inline-flex items-center gap-2 rounded-full
          ${variantStyles[variant]} ${sizeStyles[size]}
          ${className}
        `}
        {...props}
      >
        {children}
        {onRemove && (
          <button
            onClick={onRemove}
            className="ml-1 text-current hover:opacity-70 transition-opacity"
            aria-label="Remove badge"
          >
            ×
          </button>
        )}
      </span>
    );
  },
);

Badge.displayName = "Badge";

export default Badge;
