# ZenFeedback Component

A beautiful, accessible feedback component for React applications, inspired by Vercel's feedback system.

## Features

- 🐛 **Three feedback types**: Issue, Idea, and Other
- 📧 **Optional email collection**: Users can optionally provide their email
- ♿ **Fully accessible**: Built with ARIA labels and keyboard navigation
- 🌙 **Dark mode support**: Automatically adapts to your theme
- 🎨 **Customizable**: Easy to style and customize
- 📱 **Responsive**: Works great on all screen sizes
- 🔧 **TypeScript support**: Full type definitions included

## Installation

This component is designed to work with shadcn/ui. To install it:

```bash
npx shadcn@latest add https://raw.githubusercontent.com/your-username/zenfeedback/main/registry/feedback.json
```

## Usage

### Basic Usage

```tsx
import { Feedback, FeedbackData } from "@/components/ui/feedback"

function App() {
  const handleSubmit = (data: FeedbackData) => {
    console.log("Feedback submitted:", data)
    // Handle the feedback data
  }

  const handleChange = (data: Partial<FeedbackData>) => {
    console.log("Feedback changed:", data)
    // Handle real-time changes
  }

  return (
    <Feedback
      onSubmit={handleSubmit}
      onChange={handleChange}
    />
  )
}
```

### Advanced Usage

```tsx
<Feedback
  placeholder="What's on your mind?"
  submitText="Send Feedback"
  disabled={false}
  onSubmit={handleSubmit}
  onChange={handleChange}
  className="max-w-lg"
/>
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `onSubmit` | `(data: FeedbackData) => void` | - | Callback when feedback is submitted |
| `onChange` | `(data: Partial<FeedbackData>) => void` | - | Callback when feedback data changes |
| `placeholder` | `string` | `"What's on your mind?"` | Placeholder text for message input |
| `submitText` | `string` | `"Send feedback"` | Text for submit button |
| `disabled` | `boolean` | `false` | Disable the entire component |
| `className` | `string` | - | Additional CSS classes |

## Data Structure

The component uses the following data structure:

```typescript
interface FeedbackData {
  type: "issue" | "idea" | "other"
  message: string
  email?: string
}
```

## Styling

The component uses Tailwind CSS classes and follows the shadcn/ui design system. It automatically adapts to your theme colors and supports both light and dark modes.

## Accessibility

- All form elements have proper labels
- Keyboard navigation is fully supported
- Screen reader friendly
- Focus management is handled properly
- ARIA attributes are included where needed

## Examples

### Issue Report
```tsx
<Feedback
  placeholder="Describe the issue you're experiencing..."
  submitText="Report Issue"
  onSubmit={(data) => {
    if (data.type === "issue") {
      // Handle issue reporting
    }
  }}
/>
```

### Feature Request
```tsx
<Feedback
  placeholder="What feature would you like to see?"
  submitText="Request Feature"
  onSubmit={(data) => {
    if (data.type === "idea") {
      // Handle feature requests
    }
  }}
/>
```

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

MIT License - see LICENSE file for details.

## Demo

Visit our [demo site](https://zenfeedback-demo.vercel.app) to see the component in action.