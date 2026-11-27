import { cn } from "cn"
import { User } from "lucide-react"

interface AvatarProps {
  src?: string
  alt?: string
  className?: string
  size?: "sm" | "md" | "lg"
  verified?: boolean
}

function Avatar({
  src,
  alt = "User",
  className,
  size = "md",
  verified = false,
}: AvatarProps) {
  const sizeClasses = {
    sm: "h-8 w-8",
    md: "h-10 w-10",
    lg: "h-14 w-14",
  }

  return (
    <div
      className={cn(
        "relative inline-flex shrink-0 overflow-hidden rounded-full",
        sizeClasses[size],
        className
      )}
    >
      {src ? (
        <img
          src={src}
          alt={alt}
          className="aspect-square h-full w-full object-cover"
        />
      ) : (
        <div className="flex items-center justify-center h-full w-full bg-muted">
          <User className="h-5 w-5 text-muted-foreground" />
        </div>
      )}
      {verified && (
        <div className="absolute right-1 top-1 flex h-5 w-5 items-center justify-center rounded-full bg-green-500">
          <User className="h-3 w-3 text-white" />
        </div>
      )}
    </div>
  )
}

export { Avatar }