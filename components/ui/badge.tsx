import { cn } from "cn"

interface BadgeProps {
  variant?: "success" | "pending" | "failed" | "neutral" | "featured"
  className?: string
  children?: React.ReactNode
}

const badgeVariants = {
  success: "bg-green-100/20 text-green-400 dark:bg-green-100/30 dark:text-green-500",
  pending: "bg-amber-100/20 text-amber-400 dark:bg-amber-100/30 dark:text-amber-500",
  failed: "bg-rose-100/20 text-rose-400 dark:bg-rose-100/30 dark:text-rose-500",
  neutral: "bg-gray-100/20 text-gray-300 dark:bg-gray-100/30 dark:text-gray-400",
  featured: "bg-purple-100/20 text-purple-400 dark:bg-purple-100/30 dark:text-purple-500",
}

function Badge({
  variant = "neutral",
  className,
  children,
}: BadgeProps) {
  const badgeClass = badgeVariants[variant]
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium",
        badgeClass,
        className
      )}
    >
      {children}
    </span>
  )
}

export { Badge }