"use client"

import { Feedback } from "@/components/ui/feedback"
import { Bug, Lightbulb, MessageSquare, Star } from "lucide-react"
import { useState } from "react"

export default function DemoPage() {
  const [feedback, setFeedback] = useState<{ option: string; message: string } | null>(null)

  const handleSubmit = (option: string, message?: string) => {
    setFeedback({ option, message: message || "" })
    console.log("Feedback submitted:", { option, message })
  }

  const handleChange = (option: string) => {
    console.log("Option changed:", option)
  }

  const customOptions = [
    {
      id: "bug",
      label: "Bug Report",
      icon: Bug,
      description: "Something isn't working as expected"
    },
    {
      id: "feature",
      label: "Feature Request",
      icon: Lightbulb,
      description: "Suggest a new feature or improvement"
    },
    {
      id: "general",
      label: "General Feedback",
      icon: MessageSquare,
      description: "Share your thoughts or suggestions"
    },
    {
      id: "rating",
      label: "Rating",
      icon: Star,
      description: "Rate your experience"
    }
  ]

  return (
    <div className="min-h-screen bg-background p-8">
      <div className="max-w-4xl mx-auto space-y-12">
        <div className="text-center space-y-4">
          <h1 className="text-4xl font-bold">Feedback Component Demo</h1>
          <p className="text-lg text-muted-foreground">
            A flexible feedback component with customizable options and event handling
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Default Feedback Component */}
          <div className="space-y-4">
            <h2 className="text-2xl font-semibold">Default Feedback</h2>
            <div className="p-6 border rounded-lg bg-card">
              <Feedback
                onSubmit={handleSubmit}
                onChange={handleChange}
              />
            </div>
          </div>

          {/* Custom Options Feedback */}
          <div className="space-y-4">
            <h2 className="text-2xl font-semibold">Custom Options</h2>
            <div className="p-6 border rounded-lg bg-card">
              <Feedback
                options={customOptions}
                onSubmit={handleSubmit}
                onChange={handleChange}
                placeholder="Tell us more about your experience..."
                submitText="Send Feedback"
              />
            </div>
          </div>

          {/* Disabled State */}
          <div className="space-y-4">
            <h2 className="text-2xl font-semibold">Disabled State</h2>
            <div className="p-6 border rounded-lg bg-card">
              <Feedback
                onSubmit={handleSubmit}
                onChange={handleChange}
                disabled={true}
              />
            </div>
          </div>

          {/* Different Variants */}
          <div className="space-y-4">
            <h2 className="text-2xl font-semibold">Different Variants</h2>
            <div className="p-6 border rounded-lg bg-card space-y-4">
              <div>
                <h3 className="text-sm font-medium mb-2">Default Variant</h3>
                <Feedback
                  onSubmit={handleSubmit}
                  onChange={handleChange}
                  variant="default"
                />
              </div>
              <div>
                <h3 className="text-sm font-medium mb-2">Ghost Variant</h3>
                <Feedback
                  onSubmit={handleSubmit}
                  onChange={handleChange}
                  variant="ghost"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Feedback Display */}
        {feedback && (
          <div className="space-y-4">
            <h2 className="text-2xl font-semibold">Last Submitted Feedback</h2>
            <div className="p-6 border rounded-lg bg-card">
              <div className="space-y-2">
                <div>
                  <span className="font-medium">Option:</span> {feedback.option}
                </div>
                {feedback.message && (
                  <div>
                    <span className="font-medium">Message:</span> {feedback.message}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Usage Examples */}
        <div className="space-y-4">
          <h2 className="text-2xl font-semibold">Usage Examples</h2>
          <div className="space-y-4">
            <div className="p-4 border rounded-lg bg-muted/50">
              <h3 className="font-medium mb-2">Basic Usage</h3>
              <pre className="text-sm overflow-x-auto">
{`<Feedback
  onSubmit={(option, message) => {
    console.log('Feedback:', { option, message })
  }}
  onChange={(option) => {
    console.log('Selected:', option)
  }}
/>`}
              </pre>
            </div>

            <div className="p-4 border rounded-lg bg-muted/50">
              <h3 className="font-medium mb-2">Custom Options</h3>
              <pre className="text-sm overflow-x-auto">
{`const customOptions = [
  {
    id: "bug",
    label: "Bug Report",
    icon: Bug,
    description: "Something isn't working"
  },
  {
    id: "feature",
    label: "Feature Request", 
    icon: Lightbulb,
    description: "Suggest an improvement"
  }
]

<Feedback
  options={customOptions}
  onSubmit={handleSubmit}
  placeholder="Describe your feedback..."
  submitText="Send Message"
/>`}
              </pre>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}