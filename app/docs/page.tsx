import { Feedback, FeedbackData } from "@/components/ui/feedback"

export default function DocsPage() {
  return (
    <div className="min-h-screen bg-background p-8">
      <div className="max-w-4xl mx-auto">
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-foreground mb-4">
            ZenFeedback Documentation
          </h1>
          <p className="text-lg text-muted-foreground">
            Complete guide to using the ZenFeedback component
          </p>
        </div>

        <div className="space-y-12">
          {/* Installation */}
          <section>
            <h2 className="text-3xl font-semibold mb-6">Installation</h2>
            <div className="bg-card border rounded-lg p-6">
              <p className="mb-4">Install via shadcn/ui CLI:</p>
              <pre className="bg-muted p-4 rounded text-sm overflow-x-auto">
{`npx shadcn@latest add https://raw.githubusercontent.com/your-username/zenfeedback/main/registry/feedback.json`}
              </pre>
            </div>
          </section>

          {/* Basic Usage */}
          <section>
            <h2 className="text-3xl font-semibold mb-6">Basic Usage</h2>
            <div className="bg-card border rounded-lg p-6">
              <pre className="bg-muted p-4 rounded text-sm overflow-x-auto mb-4">
{`import { Feedback, FeedbackData } from "@/components/ui/feedback"

function App() {
  const handleSubmit = (data: FeedbackData) => {
    console.log("Feedback submitted:", data)
  }

  return (
    <Feedback
      onSubmit={handleSubmit}
      onChange={(data) => console.log("Changed:", data)}
    />
  )
}`}
              </pre>
              <div className="border-t pt-4">
                <h3 className="font-medium mb-2">Live Example:</h3>
                <Feedback
                  onSubmit={(data) => alert(`Thank you for your ${data.type}!`)}
                  onChange={(data) => console.log("Changed:", data)}
                />
              </div>
            </div>
          </section>

          {/* Props */}
          <section>
            <h2 className="text-3xl font-semibold mb-6">Props</h2>
            <div className="bg-card border rounded-lg p-6">
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left p-2">Prop</th>
                      <th className="text-left p-2">Type</th>
                      <th className="text-left p-2">Default</th>
                      <th className="text-left p-2">Description</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b">
                      <td className="p-2 font-mono">onSubmit</td>
                      <td className="p-2 font-mono">(data: FeedbackData) => void</td>
                      <td className="p-2">-</td>
                      <td className="p-2">Callback when feedback is submitted</td>
                    </tr>
                    <tr className="border-b">
                      <td className="p-2 font-mono">onChange</td>
                      <td className="p-2 font-mono">(data: Partial&lt;FeedbackData&gt;) => void</td>
                      <td className="p-2">-</td>
                      <td className="p-2">Callback when feedback data changes</td>
                    </tr>
                    <tr className="border-b">
                      <td className="p-2 font-mono">placeholder</td>
                      <td className="p-2 font-mono">string</td>
                      <td className="p-2">"What's on your mind?"</td>
                      <td className="p-2">Placeholder text for message input</td>
                    </tr>
                    <tr className="border-b">
                      <td className="p-2 font-mono">submitText</td>
                      <td className="p-2 font-mono">string</td>
                      <td className="p-2">"Send feedback"</td>
                      <td className="p-2">Text for submit button</td>
                    </tr>
                    <tr className="border-b">
                      <td className="p-2 font-mono">disabled</td>
                      <td className="p-2 font-mono">boolean</td>
                      <td className="p-2">false</td>
                      <td className="p-2">Disable the entire component</td>
                    </tr>
                    <tr>
                      <td className="p-2 font-mono">className</td>
                      <td className="p-2 font-mono">string</td>
                      <td className="p-2">-</td>
                      <td className="p-2">Additional CSS classes</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </section>

          {/* Data Structure */}
          <section>
            <h2 className="text-3xl font-semibold mb-6">Data Structure</h2>
            <div className="bg-card border rounded-lg p-6">
              <pre className="bg-muted p-4 rounded text-sm overflow-x-auto">
{`interface FeedbackData {
  type: "issue" | "idea" | "other"
  message: string
  email?: string
}`}
              </pre>
            </div>
          </section>

          {/* Examples */}
          <section>
            <h2 className="text-3xl font-semibold mb-6">Examples</h2>
            
            <div className="space-y-6">
              <div className="bg-card border rounded-lg p-6">
                <h3 className="text-xl font-semibold mb-4">Issue Reporting</h3>
                <pre className="bg-muted p-4 rounded text-sm overflow-x-auto mb-4">
{`<Feedback
  placeholder="Describe the issue you're experiencing..."
  submitText="Report Issue"
  onSubmit={(data) => {
    if (data.type === "issue") {
      // Handle issue reporting
      console.log("Issue reported:", data.message)
    }
  }}
/>`}
                </pre>
                <div className="border-t pt-4">
                  <Feedback
                    placeholder="Describe the issue you're experiencing..."
                    submitText="Report Issue"
                    onSubmit={(data) => {
                      if (data.type === "issue") {
                        alert(`Issue reported: ${data.message}`)
                      }
                    }}
                  />
                </div>
              </div>

              <div className="bg-card border rounded-lg p-6">
                <h3 className="text-xl font-semibold mb-4">Feature Request</h3>
                <pre className="bg-muted p-4 rounded text-sm overflow-x-auto mb-4">
{`<Feedback
  placeholder="What feature would you like to see?"
  submitText="Request Feature"
  onSubmit={(data) => {
    if (data.type === "idea") {
      // Handle feature requests
      console.log("Feature requested:", data.message)
    }
  }}
/>`}
                </pre>
                <div className="border-t pt-4">
                  <Feedback
                    placeholder="What feature would you like to see?"
                    submitText="Request Feature"
                    onSubmit={(data) => {
                      if (data.type === "idea") {
                        alert(`Feature requested: ${data.message}`)
                      }
                    }}
                  />
                </div>
              </div>

              <div className="bg-card border rounded-lg p-6">
                <h3 className="text-xl font-semibold mb-4">Disabled State</h3>
                <pre className="bg-muted p-4 rounded text-sm overflow-x-auto mb-4">
{`<Feedback
  disabled={true}
  placeholder="This form is disabled"
  submitText="Disabled"
/>`}
                </pre>
                <div className="border-t pt-4">
                  <Feedback
                    disabled={true}
                    placeholder="This form is disabled"
                    submitText="Disabled"
                  />
                </div>
              </div>
            </div>
          </section>

          {/* Accessibility */}
          <section>
            <h2 className="text-3xl font-semibold mb-6">Accessibility</h2>
            <div className="bg-card border rounded-lg p-6">
              <ul className="space-y-2 text-sm">
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                  All form elements have proper labels
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                  Keyboard navigation is fully supported
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                  Screen reader friendly
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                  Focus management is handled properly
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                  ARIA attributes are included where needed
                </li>
              </ul>
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}