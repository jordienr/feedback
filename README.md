# ZenFeedback Component

A flexible feedback component for shadcn/ui with customizable options and event handling. Perfect for collecting user feedback with predefined categories like Issue, Idea, and Other.

## 🚀 Features

- 🎯 **Three Default Options**: Issue, Idea, and Other with descriptive icons
- 🎨 **Customizable Options**: Define your own feedback categories
- 📝 **Optional Message Field**: Collect additional details from users
- 🎭 **Multiple Variants**: Default, outline, and ghost button styles
- ♿ **Accessible**: Built with accessibility in mind
- 📱 **Responsive**: Works great on all screen sizes
- 🔧 **Framework Agnostic**: Works with any React framework

## 📦 Installation

```bash
npm install class-variance-authority clsx tailwind-merge lucide-react
```

## 🎯 Quick Start

```tsx
import { Feedback } from "@/components/ui/feedback"

function MyComponent() {
  const handleSubmit = (option: string, message?: string) => {
    console.log("Feedback:", { option, message })
  }

  return (
    <Feedback
      onSubmit={handleSubmit}
      onChange={(option) => console.log("Selected:", option)}
    />
  )
}
```

## 🎨 Customization

### Custom Options

```tsx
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
/>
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

## 📚 Documentation

- [Component Documentation](./docs/feedback.md)
- [API Reference](./docs/feedback.md#api-reference)
- [Examples](./docs/feedback.md#examples)

## 🎮 Demo

Check out the live demo at [zenfeedback.vercel.app/demo](https://zenfeedback.vercel.app/demo)

## 🏗️ Development

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build
```

## 📋 Registry Files

This component is ready to be published to the shadcn/ui registry. The registry files are located in the `registry/` directory:

- `registry/index.json` - Main registry configuration
- `registry/components/ui/feedback.json` - Component metadata
- `registry/components/ui/feedback.tsx` - Component source code

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

MIT License - see LICENSE file for details.

## 🔗 Links

- [shadcn/ui Registry](https://ui.shadcn.com/docs/registry/getting-started)
- [Live Demo](https://zenfeedback.vercel.app/demo)
- [Documentation](https://zenfeedback.vercel.app/docs/feedback)