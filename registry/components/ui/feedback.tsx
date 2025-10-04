"use client"

import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"
import { Bug, Lightbulb, MessageSquare } from "lucide-react"

const feedbackVariants = cva(
  "inline-flex items-center justify-center rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary/90",
        outline: "border border-input bg-background hover:bg-accent hover:text-accent-foreground",
        ghost: "hover:bg-accent hover:text-accent-foreground",
      },
      size: {
        default: "h-10 px-4 py-2",
        sm: "h-9 rounded-md px-3",
        lg: "h-11 rounded-md px-8",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "outline",
      size: "default",
    },
  }
)

export interface FeedbackOption {
  id: string
  label: string
  icon: React.ComponentType<{ className?: string }>
  description?: string
}

export interface FeedbackProps extends VariantProps<typeof feedbackVariants> {
  options?: FeedbackOption[]
  selectedOption?: string
  onSubmit?: (option: string, message?: string) => void
  onChange?: (option: string) => void
  placeholder?: string
  submitText?: string
  className?: string
  disabled?: boolean
}

const defaultOptions: FeedbackOption[] = [
  {
    id: "issue",
    label: "Issue",
    icon: Bug,
    description: "Report a bug or problem"
  },
  {
    id: "idea",
    label: "Idea",
    icon: Lightbulb,
    description: "Share a feature request or improvement"
  },
  {
    id: "other",
    label: "Other",
    icon: MessageSquare,
    description: "General feedback or comment"
  }
]

export const Feedback = React.forwardRef<HTMLDivElement, FeedbackProps>(
  ({
    options = defaultOptions,
    selectedOption,
    onSubmit,
    onChange,
    placeholder = "Tell us more about your feedback...",
    submitText = "Submit Feedback",
    className,
    disabled = false,
    variant,
    size,
    ...props
  }, ref) => {
    const [currentOption, setCurrentOption] = React.useState(selectedOption || "")
    const [message, setMessage] = React.useState("")
    const [isSubmitting, setIsSubmitting] = React.useState(false)

    const handleOptionSelect = (optionId: string) => {
      setCurrentOption(optionId)
      onChange?.(optionId)
    }

    const handleSubmit = async (e: React.FormEvent) => {
      e.preventDefault()
      if (!currentOption || disabled) return

      setIsSubmitting(true)
      try {
        await onSubmit?.(currentOption, message)
        setMessage("")
        setCurrentOption("")
      } catch (error) {
        console.error("Error submitting feedback:", error)
      } finally {
        setIsSubmitting(false)
      }
    }

    return (
      <div ref={ref} className={cn("w-full max-w-md", className)} {...props}>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium">What type of feedback do you have?</label>
            <div className="grid grid-cols-1 gap-2">
              {options.map((option) => {
                const Icon = option.icon
                const isSelected = currentOption === option.id
                
                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => handleOptionSelect(option.id)}
                    disabled={disabled}
                    className={cn(
                      "flex items-center gap-3 p-3 rounded-lg border text-left transition-colors",
                      isSelected
                        ? "border-primary bg-primary/5 text-primary"
                        : "border-border hover:bg-accent hover:text-accent-foreground",
                      disabled && "opacity-50 cursor-not-allowed"
                    )}
                  >
                    <Icon className="h-5 w-5 flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                      <div className="font-medium">{option.label}</div>
                      {option.description && (
                        <div className="text-sm text-muted-foreground">
                          {option.description}
                        </div>
                      )}
                    </div>
                  </button>
                )
              })}
            </div>
          </div>

          {currentOption && (
            <div className="space-y-2">
              <label htmlFor="feedback-message" className="text-sm font-medium">
                Additional details (optional)
              </label>
              <textarea
                id="feedback-message"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder={placeholder}
                disabled={disabled}
                rows={3}
                className="w-full px-3 py-2 border border-input rounded-md bg-background text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
              />
            </div>
          )}

          {currentOption && (
            <button
              type="submit"
              disabled={disabled || isSubmitting}
              className={cn(feedbackVariants({ variant, size }), "w-full")}
            >
              {isSubmitting ? "Submitting..." : submitText}
            </button>
          )}
        </form>
      </div>
    )
  }
)

Feedback.displayName = "Feedback"