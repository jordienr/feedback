# Feedback Component

A flexible feedback component for shadcn/ui with customizable options and event handling. Perfect for collecting user feedback with predefined categories like Issue, Idea, and Other.

## Features

- 🎯 **Three Default Options**: Issue, Idea, and Other with descriptive icons
- 🎨 **Customizable Options**: Define your own feedback categories
- 📝 **Optional Message Field**: Collect additional details from users
- 🎭 **Multiple Variants**: Default, outline, and ghost button styles
- ♿ **Accessible**: Built with accessibility in mind
- 📱 **Responsive**: Works great on all screen sizes
- 🔧 **Framework Agnostic**: Works with any React framework

## Installation

```bash
npm install class-variance-authority clsx tailwind-merge lucide-react
```

## Usage

### Basic Usage

```tsx
import { Feedback } from "@/components/ui/feedback"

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
}
```

### Custom Options

```tsx
import { Feedback } from "@/components/ui/feedback"
import { Bug, Lightbulb, MessageSquare, Star } from "lucide-react"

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

function MyComponent() {
  return (
    <Feedback
      options={customOptions}
      onSubmit={handleSubmit}
      placeholder="Tell us more about your experience..."
      submitText="Send Feedback"
    />
  )
}
```

### Different Variants

```tsx
// Default variant
<Feedback variant="default" onSubmit={handleSubmit} />

// Outline variant (default)
<Feedback variant="outline" onSubmit={handleSubmit} />

// Ghost variant
<Feedback variant="ghost" onSubmit={handleSubmit} />
```

### Disabled State

```tsx
<Feedback
  onSubmit={handleSubmit}
  disabled={true}
/>
```

## API Reference

### FeedbackProps

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `options` | `FeedbackOption[]` | Default options | Array of feedback options |
| `selectedOption` | `string` | `""` | Currently selected option |
| `onSubmit` | `(option: string, message?: string) => void` | - | Callback when feedback is submitted |
| `onChange` | `(option: string) => void` | - | Callback when option changes |
| `placeholder` | `string` | `"Tell us more about your feedback..."` | Placeholder text for message field |
| `submitText` | `string` | `"Submit Feedback"` | Text for submit button |
| `className` | `string` | - | Additional CSS classes |
| `disabled` | `boolean` | `false` | Whether the component is disabled |
| `variant` | `"default" \| "outline" \| "ghost"` | `"outline"` | Button variant |
| `size` | `"default" \| "sm" \| "lg" \| "icon"` | `"default"` | Button size |

### FeedbackOption

| Property | Type | Description |
|----------|------|-------------|
| `id` | `string` | Unique identifier for the option |
| `label` | `string` | Display label for the option |
| `icon` | `React.ComponentType<{ className?: string }>` | Icon component |
| `description` | `string` | Optional description text |

## Default Options

The component comes with three default options:

1. **Issue** (Bug icon) - Report a bug or problem
2. **Idea** (Lightbulb icon) - Share a feature request or improvement  
3. **Other** (MessageSquare icon) - General feedback or comment

## Styling

The component uses Tailwind CSS classes and follows the shadcn/ui design system. You can customize the appearance by:

1. Modifying the CSS variables in your global styles
2. Using the `className` prop to add custom styles
3. Overriding the component's internal styles

## Accessibility

The component is built with accessibility in mind:

- Proper ARIA labels and roles
- Keyboard navigation support
- Screen reader friendly
- Focus management
- Semantic HTML structure

## Examples

### Integration with Form Libraries

```tsx
import { useForm } from "react-hook-form"
import { Feedback } from "@/components/ui/feedback"

function FeedbackForm() {
  const { handleSubmit, setValue, watch } = useForm()

  const onSubmit = (data: any) => {
    console.log("Form data:", data)
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <Feedback
        onChange={(option) => setValue("feedbackType", option)}
        onSubmit={(option, message) => {
          setValue("feedbackType", option)
          setValue("message", message)
          handleSubmit(onSubmit)()
        }}
      />
    </form>
  )
}
```

### API Integration

```tsx
import { Feedback } from "@/components/ui/feedback"

function FeedbackComponent() {
  const handleSubmit = async (option: string, message?: string) => {
    try {
      const response = await fetch("/api/feedback", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          type: option,
          message: message || "",
          timestamp: new Date().toISOString(),
        }),
      })

      if (response.ok) {
        // Show success message
        console.log("Feedback submitted successfully!")
      }
    } catch (error) {
      console.error("Error submitting feedback:", error)
    }
  }

  return <Feedback onSubmit={handleSubmit} />
}
```

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

MIT License - see LICENSE file for details.