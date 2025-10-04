#!/usr/bin/env node

import { execSync } from "child_process"
import { readFileSync, writeFileSync } from "fs"
import { join } from "path"

const componentName = "feedback"
const componentPath = "components/ui/feedback"

console.log(`Installing ${componentName} component...`)

// Install dependencies
const dependencies = [
  "class-variance-authority",
  "clsx", 
  "tailwind-merge",
  "lucide-react"
]

console.log("Installing dependencies...")
dependencies.forEach(dep => {
  try {
    execSync(`npm install ${dep}`, { stdio: "inherit" })
  } catch (error) {
    console.error(`Failed to install ${dep}:`, error)
  }
})

// Copy component files
console.log("Copying component files...")
try {
  const componentContent = readFileSync(join(__dirname, `${componentPath}.tsx`), "utf-8")
  writeFileSync(join(process.cwd(), "components/ui/feedback.tsx"), componentContent)
  console.log("✅ Component installed successfully!")
} catch (error) {
  console.error("Failed to copy component files:", error)
}

console.log(`
🎉 ${componentName} component has been installed!

Next steps:
1. Import the component: import { Feedback } from "@/components/ui/feedback"
2. Use it in your app: <Feedback onSubmit={handleSubmit} />
3. Check the documentation: https://zenfeedback.vercel.app/docs/feedback

Happy coding! 🚀
`)