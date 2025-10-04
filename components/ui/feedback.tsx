"use client"

import * as React from "react"
import { cn } from "@/lib/utils"

export interface FeedbackProps {
  className?: string
  onSubmit?: (data: FeedbackData) => void
  onChange?: (data: Partial<FeedbackData>) => void
  placeholder?: string
  submitText?: string
  disabled?: boolean
}

export interface FeedbackData {
  type: "issue" | "idea" | "other"
  message: string
  email?: string
}

export const Feedback = React.forwardRef<HTMLDivElement, FeedbackProps>(
  ({ className, onSubmit, onChange, placeholder = "What's on your mind?", submitText = "Send feedback", disabled = false, ...props }, ref) => {
    const [feedbackData, setFeedbackData] = React.useState<FeedbackData>({
      type: "issue",
      message: "",
      email: ""
    })

    const handleTypeChange = (type: FeedbackData["type"]) => {
      const newData = { ...feedbackData, type }
      setFeedbackData(newData)
      onChange?.(newData)
    }

    const handleMessageChange = (message: string) => {
      const newData = { ...feedbackData, message }
      setFeedbackData(newData)
      onChange?.(newData)
    }

    const handleEmailChange = (email: string) => {
      const newData = { ...feedbackData, email }
      setFeedbackData(newData)
      onChange?.(newData)
    }

    const handleSubmit = (e: React.FormEvent) => {
      e.preventDefault()
      if (feedbackData.message.trim()) {
        onSubmit?.(feedbackData)
        setFeedbackData({ type: "issue", message: "", email: "" })
      }
    }

    return (
      <div ref={ref} className={cn("w-full max-w-md mx-auto", className)} {...props}>
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Feedback Type Selection */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground">Type</label>
            <div className="flex gap-2">
              {[
                { value: "issue", label: "Issue", icon: "🐛" },
                { value: "idea", label: "Idea", icon: "💡" },
                { value: "other", label: "Other", icon: "💬" }
              ].map(({ value, label, icon }) => (
                <button
                  key={value}
                  type="button"
                  onClick={() => handleTypeChange(value as FeedbackData["type"])}
                  disabled={disabled}
                  className={cn(
                    "flex items-center gap-2 px-3 py-2 text-sm font-medium rounded-md border transition-colors",
                    "hover:bg-accent hover:text-accent-foreground",
                    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
                    "disabled:pointer-events-none disabled:opacity-50",
                    feedbackData.type === value
                      ? "bg-primary text-primary-foreground border-primary"
                      : "bg-background text-foreground border-border"
                  )}
                >
                  <span>{icon}</span>
                  {label}
                </button>
              ))}
            </div>
          </div>

          {/* Message Input */}
          <div className="space-y-2">
            <label htmlFor="feedback-message" className="text-sm font-medium text-foreground">
              Message
            </label>
            <textarea
              id="feedback-message"
              value={feedbackData.message}
              onChange={(e) => handleMessageChange(e.target.value)}
              placeholder={placeholder}
              disabled={disabled}
              rows={4}
              className={cn(
                "flex w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background",
                "placeholder:text-muted-foreground",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
                "disabled:cursor-not-allowed disabled:opacity-50",
                "resize-none"
              )}
            />
          </div>

          {/* Email Input (Optional) */}
          <div className="space-y-2">
            <label htmlFor="feedback-email" className="text-sm font-medium text-foreground">
              Email (optional)
            </label>
            <input
              id="feedback-email"
              type="email"
              value={feedbackData.email}
              onChange={(e) => handleEmailChange(e.target.value)}
              placeholder="your@email.com"
              disabled={disabled}
              className={cn(
                "flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background",
                "placeholder:text-muted-foreground",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
                "disabled:cursor-not-allowed disabled:opacity-50"
              )}
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={disabled || !feedbackData.message.trim()}
            className={cn(
              "inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
              "disabled:pointer-events-none disabled:opacity-50",
              "bg-primary text-primary-foreground hover:bg-primary/90",
              "h-10 px-4 py-2 w-full"
            )}
          >
            {submitText}
          </button>
        </form>
      </div>
    )
  }
)
Feedback.displayName = "Feedback"