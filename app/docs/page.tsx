import { Feedback } from "@/components/ui/feedback"
import { Bug, Lightbulb, MessageSquare, Star } from "lucide-react"

export default function DocsPage() {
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
          <h1 className="text-4xl font-bold">Feedback Component Documentation</h1>
          <p className="text-lg text-muted-foreground">
            A flexible feedback component for shadcn/ui with customizable options and event handling
          </p>
        </div>

        <div className="prose prose-lg max-w-none">
          <h2>Features</h2>
          <ul>
            <li>🎯 Three Default Options: Issue, Idea, and Other with descriptive icons</li>
            <li>🎨 Customizable Options: Define your own feedback categories</li>
            <li>📝 Optional Message Field: Collect additional details from users</li>
            <li>🎭 Multiple Variants: Default, outline, and ghost button styles</li>
            <li>♿ Accessible: Built with accessibility in mind</li>
            <li>📱 Responsive: Works great on all screen sizes</li>
            <li>🔧 Framework Agnostic: Works with any React framework</li>
          </ul>

          <h2>Installation</h2>
          <pre className="bg-muted p-4 rounded-lg overflow-x-auto">
{`npm install class-variance-authority clsx tailwind-merge lucide-react`}
          </pre>

          <h2>Basic Usage</h2>
          <pre className="bg-muted p-4 rounded-lg overflow-x-auto">
{`import { Feedback } from "@/components/ui/feedback"

function MyComponent() {
  const handleSubmit = (option: string, message?: string) => {
    console.log("Feedback:", { option, message })
  }

  const handleChange = (option: string) => {
    console.log("Selected:", option)
  }

  return (
    <Feedback
      onSubmit={handleSubmit}
      onChange={handleChange}
    />
  )
}`}
          </pre>

          <h2>Custom Options</h2>
          <pre className="bg-muted p-4 rounded-lg overflow-x-auto">
{`import { Bug, Lightbulb, MessageSquare, Star } from "lucide-react"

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
    id: "rating",
    label: "Rating",
    icon: Star,
    description: "Rate your experience"
  }
]

<Feedback
  options={customOptions}
  onSubmit={handleSubmit}
  placeholder="Tell us more about your experience..."
  submitText="Send Feedback"
/>`}
          </pre>

          <h2>API Reference</h2>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse border border-border">
              <thead>
                <tr className="bg-muted">
                  <th className="border border-border p-2 text-left">Prop</th>
                  <th className="border border-border p-2 text-left">Type</th>
                  <th className="border border-border p-2 text-left">Default</th>
                  <th className="border border-border p-2 text-left">Description</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="border border-border p-2 font-mono">options</td>
                  <td className="border border-border p-2 font-mono">FeedbackOption[]</td>
                  <td className="border border-border p-2">Default options</td>
                  <td className="border border-border p-2">Array of feedback options</td>
                </tr>
                <tr>
                  <td className="border border-border p-2 font-mono">selectedOption</td>
                  <td className="border border-border p-2 font-mono">string</td>
                  <td className="border border-border p-2">""</td>
                  <td className="border border-border p-2">Currently selected option</td>
                </tr>
                <tr>
                  <td className="border border-border p-2 font-mono">onSubmit</td>
                  <td className="border border-border p-2 font-mono">(option: string, message?: string) => void</td>
                  <td className="border border-border p-2">-</td>
                  <td className="border border-border p-2">Callback when feedback is submitted</td>
                </tr>
                <tr>
                  <td className="border border-border p-2 font-mono">onChange</td>
                  <td className="border border-border p-2 font-mono">(option: string) => void</td>
                  <td className="border border-border p-2">-</td>
                  <td className="border border-border p-2">Callback when option changes</td>
                </tr>
                <tr>
                  <td className="border border-border p-2 font-mono">placeholder</td>
                  <td className="border border-border p-2 font-mono">string</td>
                  <td className="border border-border p-2">"Tell us more about your feedback..."</td>
                  <td className="border border-border p-2">Placeholder text for message field</td>
                </tr>
                <tr>
                  <td className="border border-border p-2 font-mono">submitText</td>
                  <td className="border border-border p-2 font-mono">string</td>
                  <td className="border border-border p-2">"Submit Feedback"</td>
                  <td className="border border-border p-2">Text for submit button</td>
                </tr>
                <tr>
                  <td className="border border-border p-2 font-mono">disabled</td>
                  <td className="border border-border p-2 font-mono">boolean</td>
                  <td className="border border-border p-2">false</td>
                  <td className="border border-border p-2">Whether the component is disabled</td>
                </tr>
                <tr>
                  <td className="border border-border p-2 font-mono">variant</td>
                  <td className="border border-border p-2 font-mono">"default" | "outline" | "ghost"</td>
                  <td className="border border-border p-2">"outline"</td>
                  <td className="border border-border p-2">Button variant</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h2>Examples</h2>
          <div className="space-y-8">
            <div>
              <h3>Default Feedback</h3>
              <div className="p-6 border rounded-lg bg-card">
                <Feedback
                  onSubmit={(option, message) => console.log("Feedback:", { option, message })}
                  onChange={(option) => console.log("Selected:", option)}
                />
              </div>
            </div>

            <div>
              <h3>Custom Options</h3>
              <div className="p-6 border rounded-lg bg-card">
                <Feedback
                  options={customOptions}
                  onSubmit={(option, message) => console.log("Feedback:", { option, message })}
                  onChange={(option) => console.log("Selected:", option)}
                  placeholder="Tell us more about your experience..."
                  submitText="Send Feedback"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}