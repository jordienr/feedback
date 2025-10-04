"use client"

import { Feedback, FeedbackData } from "@/components/ui/feedback"
import { useState } from "react"

export default function Home() {
  const [submittedFeedback, setSubmittedFeedback] = useState<FeedbackData | null>(null)

  const handleSubmit = (data: FeedbackData) => {
    console.log("Feedback submitted:", data)
    setSubmittedFeedback(data)
    
    // Simulate API call
    setTimeout(() => {
      alert(`Thank you for your ${data.type}! We'll review it soon.`)
      setSubmittedFeedback(null)
    }, 1000)
  }

  const handleChange = (data: Partial<FeedbackData>) => {
    console.log("Feedback changed:", data)
  }

  return (
    <div className="min-h-screen bg-background p-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-foreground mb-4">
            ZenFeedback Component Demo
          </h1>
          <p className="text-lg text-muted-foreground mb-8">
            A beautiful, accessible feedback component for collecting user input
          </p>
          <div className="flex gap-4 justify-center">
            <a
              href="/docs"
              className="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-primary text-primary-foreground hover:bg-primary/90 h-10 px-4 py-2"
            >
              View Documentation
            </a>
            <a
              href="https://github.com/your-username/zenfeedback"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 border border-input bg-background hover:bg-accent hover:text-accent-foreground h-10 px-4 py-2"
            >
              View on GitHub
            </a>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Component Demo */}
          <div className="space-y-6">
            <div className="bg-card border rounded-lg p-6">
              <h2 className="text-2xl font-semibold mb-4">Live Demo</h2>
              <Feedback
                onSubmit={handleSubmit}
                onChange={handleChange}
                placeholder="Tell us what you think..."
                submitText="Send Feedback"
              />
            </div>

            {/* Usage Examples */}
            <div className="bg-card border rounded-lg p-6">
              <h2 className="text-2xl font-semibold mb-4">Usage Examples</h2>
              <div className="space-y-4">
                <div>
                  <h3 className="font-medium mb-2">Basic Usage</h3>
                  <pre className="bg-muted p-3 rounded text-sm overflow-x-auto">
{`<Feedback
  onSubmit={(data) => console.log(data)}
  onChange={(data) => console.log(data)}
/>`}
                  </pre>
                </div>
                
                <div>
                  <h3 className="font-medium mb-2">Custom Props</h3>
                  <pre className="bg-muted p-3 rounded text-sm overflow-x-auto">
{`<Feedback
  placeholder="What's on your mind?"
  submitText="Submit"
  disabled={false}
  onSubmit={handleSubmit}
  onChange={handleChange}
/>`}
                  </pre>
                </div>
              </div>
            </div>
          </div>

          {/* Features & Props */}
          <div className="space-y-6">
            <div className="bg-card border rounded-lg p-6">
              <h2 className="text-2xl font-semibold mb-4">Features</h2>
              <ul className="space-y-2 text-sm">
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                  Three feedback types: Issue, Idea, Other
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                  Optional email collection
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                  Fully accessible with ARIA labels
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                  Dark mode support
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                  Framework agnostic (React)
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                  TypeScript support
                </li>
              </ul>
            </div>

            <div className="bg-card border rounded-lg p-6">
              <h2 className="text-2xl font-semibold mb-4">Props</h2>
              <div className="space-y-3 text-sm">
                <div>
                  <code className="bg-muted px-2 py-1 rounded">onSubmit</code>
                  <p className="text-muted-foreground mt-1">
                    Callback when feedback is submitted
                  </p>
                </div>
                <div>
                  <code className="bg-muted px-2 py-1 rounded">onChange</code>
                  <p className="text-muted-foreground mt-1">
                    Callback when feedback data changes
                  </p>
                </div>
                <div>
                  <code className="bg-muted px-2 py-1 rounded">placeholder</code>
                  <p className="text-muted-foreground mt-1">
                    Placeholder text for message input
                  </p>
                </div>
                <div>
                  <code className="bg-muted px-2 py-1 rounded">submitText</code>
                  <p className="text-muted-foreground mt-1">
                    Text for submit button
                  </p>
                </div>
                <div>
                  <code className="bg-muted px-2 py-1 rounded">disabled</code>
                  <p className="text-muted-foreground mt-1">
                    Disable the entire component
                  </p>
                </div>
              </div>
            </div>

            {submittedFeedback && (
              <div className="bg-green-50 dark:bg-green-950 border border-green-200 dark:border-green-800 rounded-lg p-4">
                <h3 className="font-medium text-green-800 dark:text-green-200 mb-2">
                  Last Submitted Feedback
                </h3>
                <div className="text-sm text-green-700 dark:text-green-300">
                  <p><strong>Type:</strong> {submittedFeedback.type}</p>
                  <p><strong>Message:</strong> {submittedFeedback.message}</p>
                  {submittedFeedback.email && (
                    <p><strong>Email:</strong> {submittedFeedback.email}</p>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}