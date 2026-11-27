import { cn } from "cn"

interface FormFieldProps {
  label: string
  type?: "text" | "email" | "password" | "search" | "number"
  placeholder?: string
  description?: string
  error?: string
  className?: string
}

function FormField({
  label,
  type = "text",
  placeholder,
  description,
  error,
  className,
}: FormFieldProps) {
  return (
    <div className={cn("space-y-1.5", className)}>
      <label className="block text-sm font-medium text-foreground">{label}</label>
      <input
        type={type}
        className="w-full rounded-lg border border-border bg-background p-2 text-foreground placeholder-muted-foreground outline-none focus-ring-2 focus:ring-ring focus:ring-ring/30 transition-colors"
        placeholder={placeholder}
      />
      {description && (
        <p className="text-sm text-muted-foreground">{description}</p>
      )}
      {error && (
        <p className="text-sm text-destructive">{error}</p>
      )}
    </div>
  )
}

export { FormField }