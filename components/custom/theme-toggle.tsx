"use client"

import * as React from "react"
import { MoonIcon, Sun } from "lucide-react"
import { useTheme } from "next-themes"

import { Toggle } from "@/components/ui/toggle"

export function ThemeToggle({className}: {className?: string}) {
    const { theme, setTheme } = useTheme()
    const [mounted, setMounted] = React.useState(false)

    React.useEffect(() => {
        setMounted(true)
    }, [])

    return (
        <Toggle size={"lg"} onClick={() => setTheme(theme === "dark" ? "light" : "dark")} variant="outline" className={className}>
            {
                mounted && theme === "dark" ? (
                    <Sun className="absolute h-[1.2rem] w-[1.2rem] scale-0 rotate-90 transition-all dark:scale-100 dark:rotate-0 dark:text-neutral-100 text-neutral-900" />
                ) : (
                    <MoonIcon className="absolute h-[1.2rem] w-[1.2rem] transition-all scale-100 rotate-0  text-neutral-900" />

                )
            }

        </Toggle>

    )
}
