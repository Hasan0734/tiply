import { cn } from "cn"

interface SkeletonProps {
  className?: string
  width?: string
  height?: string
}

function Skeleton({
  className,
  width = "w-full",
  height = "h-6",
  ...props
}: SkeletonProps) {
  return (
    <div
      className={cn(
        "rounded-md animate-pulse bg-background/60",
        height === "h-6" && "h-6",
        height === "h-5" && "h-5",
        width === "w-full" && "w-full",
        width && `w-${width}`,
        className
      )}
      {...props}
    />
  )
}

// Predefined skeleton components
export const SkeletonText = ({ className }: { className?: string }) => (
  <Skeleton className={cn("w-2/3", className)} height="h-6" />
)

export const SkeletonParagraph = ({ className }: { className?: string }) => (
  <Skeleton className={cn("w-3/4", className)} height="h-5" />
)

export const SkeletonAvatar = ({ className }: { className?: string }) => (
  <Skeleton className={cn("rounded-full", className)} width="w-10" height="h-10" />
)

export const SkeletonImage = ({ className }: { className?: string }) => (
  <Skeleton className={cn("rounded-md", className)} width="w-32" height="h-20" />
)

export const SkeletonButton = ({ className }: { className?: string }) => (
  <Skeleton className={cn("rounded-2xl", className)} height="h-8" width="w-24" />
)

export const SkeletonCard = ({ className }: { className?: string }) => (
  <Skeleton className={cn("rounded-lg", className)} height="h-48" width="w-full" />
)

export { Skeleton }