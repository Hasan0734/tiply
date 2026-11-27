import { cn } from "cn"

interface CardProps {
  variant?: "default" | "interactive" | "statistic"
  className?: string
  onMouseDown?: () => void
  children?: React.ReactNode
}

function Card({
  variant = "default",
  className,
  onMouseDown,
  ...props
}: CardProps) {
  const baseClasses = "rounded-lg border border-border bg-card p-6 transition-colors"

  switch (variant) {
    case "interactive":
      return (
        <div
          className={cn(baseClasses, "cursor-pointer hover:bg-card/50 hover:shadow-sm", {
            onMouseDown,
          })}
          {...props}
        />
      )
    case "statistic":
      return (
        <div
          className={cn(baseClasses, "flex items-start gap-4")}
          {...props}
        />
      )
    case "default":
    default:
      return (
        <div className={cn(baseClasses, className)} {...props} />
      )
  }
}

export { Card }