import type { ComponentType } from "react"
import React, {
    startTransition,
    useCallback,
    useEffect,
    useMemo,
    useState,
} from "react"

type ThemeMode = "light" | "dark"

const THEME_STORAGE_KEY = "currentToggleState"
const THEME_CHANGE_EVENT = "themeChange"
const THEME_MEDIA_QUERY = "(prefers-color-scheme: dark)"
const DEFAULT_THEME: ThemeMode = "light"

function isThemeMode(value: string | null): value is ThemeMode {
    return value === "light" || value === "dark"
}

function getUserPreferredTheme(): ThemeMode {
    if (
        typeof window !== "undefined" &&
        typeof window.matchMedia === "function"
    ) {
        return window.matchMedia(THEME_MEDIA_QUERY).matches ? "dark" : "light"
    }
    return "light"
}

function getInitialTheme(): ThemeMode {
    if (typeof window === "undefined") return DEFAULT_THEME
    try {
        const stored = window.sessionStorage.getItem(THEME_STORAGE_KEY)
        return isThemeMode(stored) ? stored : DEFAULT_THEME
    } catch (error) {
        return DEFAULT_THEME
    }
}

function applyThemeToDocument(theme: ThemeMode): void {
    if (typeof document === "undefined") return
    const root = document.documentElement
    root.dataset.theme = theme
    root.style.colorScheme = theme
}

function syncPrefersColorSchemeTokenRules(theme: ThemeMode): void {
    if (typeof document === "undefined") return
    const systemTheme = getUserPreferredTheme()
    const forcedMediaTheme: ThemeMode =
        systemTheme === "light" ? (theme === "dark" ? "light" : "dark") : theme

    const styleSheets = Array.from(document.styleSheets)
    styleSheets.forEach((styleSheet) => {
        try {
            const cssRules = Array.from(styleSheet.cssRules)
            cssRules.forEach((rule, index) => {
                if (
                    rule instanceof CSSMediaRule &&
                    rule.conditionText.includes("prefers-color-scheme")
                ) {
                    const newRule = `@media (prefers-color-scheme: ${forcedMediaTheme}) { ${rule.cssText.replace(
                        /^@media[^{]+{|}$/g,
                        ""
                    )} }`
                    styleSheet.deleteRule(index)
                    styleSheet.insertRule(newRule, index)
                }
            })
        } catch (error) {
            // Intentionally ignored: some external stylesheets are not readable.
        }
    })
}

function persistAndBroadcastTheme(theme: ThemeMode): void {
    if (typeof window === "undefined") return
    try {
        window.sessionStorage.setItem(THEME_STORAGE_KEY, theme)
    } catch (error) {
        // Storage may be blocked (private mode); theme still applies for this page.
    }
    window.dispatchEvent(
        new CustomEvent<ThemeMode>(THEME_CHANGE_EVENT, { detail: theme })
    )
}

export function themeSwitcher(Component): ComponentType {
    return (props: any) => {
        const [theme, setTheme] = useState<ThemeMode>(() => getInitialTheme())

        useEffect(() => {
            applyThemeToDocument(theme)
            syncPrefersColorSchemeTokenRules(theme)
        }, [theme])

        useEffect(() => {
            if (typeof window === "undefined") return

            const handleThemeChange = (event: Event) => {
                const detail = (event as CustomEvent<ThemeMode>).detail
                if (isThemeMode(detail)) {
                    startTransition(() => {
                        setTheme(detail)
                    })
                }
            }

            window.addEventListener(THEME_CHANGE_EVENT, handleThemeChange)
            return () => {
                window.removeEventListener(
                    THEME_CHANGE_EVENT,
                    handleThemeChange
                )
            }
        }, [])

        const toggle = useCallback(() => {
            const newTheme: ThemeMode = theme === "light" ? "dark" : "light"
            startTransition(() => {
                setTheme(newTheme)
            })
            applyThemeToDocument(newTheme)
            syncPrefersColorSchemeTokenRules(newTheme)
            persistAndBroadcastTheme(newTheme)
        }, [theme])

        const handleClick = useCallback(
            (...args: any[]) => {
                if (typeof props.onClick === "function") {
                    props.onClick(...args)
                }
                toggle()
            },
            [props, toggle]
        )

        return <Component {...props} onClick={handleClick} />
    }
}

export function variantSwitcher(Component): ComponentType {
    return (props: any) => {
        const [isLoading, setIsLoading] = useState(true)
        const [currentToggleState, setCurrentToggleState] =
            useState<ThemeMode | null>(null)

        useEffect(() => {
            const initialTheme = getInitialTheme()
            startTransition(() => {
                setCurrentToggleState(initialTheme)
                setIsLoading(false)
            })
            applyThemeToDocument(initialTheme)
            syncPrefersColorSchemeTokenRules(initialTheme)
        }, [])

        useEffect(() => {
            if (typeof window === "undefined") return

            const handleThemeChange = (event: Event) => {
                const detail = (event as CustomEvent<ThemeMode>).detail
                if (isThemeMode(detail)) {
                    startTransition(() => {
                        setCurrentToggleState(detail)
                    })
                }
            }

            window.addEventListener(THEME_CHANGE_EVENT, handleThemeChange)
            return () => {
                window.removeEventListener(
                    THEME_CHANGE_EVENT,
                    handleThemeChange
                )
            }
        }, [])

        const activeVariant = useMemo(
            () => (currentToggleState === "dark" ? "Dark" : "Light"),
            [currentToggleState]
        )

        // Opacity based component transition for preventing race condition.
        return (
            <div
                className="transition-opacity duration-200"
                style={{
                    opacity: isLoading || currentToggleState === null ? 0 : 1,
                }}
            >
                <Component {...props} variant={activeVariant} />
            </div>
        )
    }
}

