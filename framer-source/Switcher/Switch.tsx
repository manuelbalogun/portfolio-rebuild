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
let manualTheme: ThemeMode | undefined
const originalMedia = new WeakMap<CSSMediaRule, string>()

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

function getManualTheme(): ThemeMode | undefined {
    if (manualTheme || typeof window === "undefined") return manualTheme
    try {
        const stored = window.sessionStorage.getItem(THEME_STORAGE_KEY)
        return isThemeMode(stored) ? stored : undefined
    } catch {
        return undefined
    }
}

function getInitialTheme(): ThemeMode {
    return getManualTheme() ?? getUserPreferredTheme()
}

function followSystemTheme(update: (theme: ThemeMode) => void) {
    const media = window.matchMedia(THEME_MEDIA_QUERY)
    const handleChange = () => {
        const selected = getManualTheme()
        const theme = selected ?? getUserPreferredTheme()
        applyThemeToDocument(theme)
        syncPrefersColorSchemeTokenRules(theme)
        update(theme)
    }
    media.addEventListener("change", handleChange)
    return () => media.removeEventListener("change", handleChange)
}

function applyThemeToDocument(theme: ThemeMode): void {
    if (typeof document === "undefined") return
    const root = document.documentElement
    root.dataset.theme = theme
    root.style.colorScheme = theme
}

function syncPrefersColorSchemeTokenRules(theme: ThemeMode): void {
    if (typeof document === "undefined") return
    const invertScheme = theme !== getUserPreferredTheme()
    for (const sheet of Array.from(document.styleSheets)) {
        try {
            for (const rule of Array.from(sheet.cssRules)) {
                if (!(rule instanceof CSSMediaRule)) continue
                const original = originalMedia.get(rule) ?? rule.media.mediaText
                if (!original.includes("prefers-color-scheme")) continue
                const query = invertScheme
                    ? original.replace(/(prefers-color-scheme:\s*)(light|dark)/g,
                        (_, prefix, scheme) => prefix + (scheme === "dark" ? "light" : "dark"))
                    : original
                if (rule.media.mediaText !== query) {
                    originalMedia.set(rule, original)
                    rule.media.mediaText = query
                }
            }
        } catch (error) {
            // Intentionally ignored: some external stylesheets are not readable.
        }
    }
}

function persistAndBroadcastTheme(theme: ThemeMode): void {
    if (typeof window === "undefined") return
    manualTheme = theme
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
                    manualTheme = detail
                    startTransition(() => {
                        setTheme(detail)
                    })
                }
            }

            const stopFollowingSystem = followSystemTheme(setTheme)
            window.addEventListener(THEME_CHANGE_EVENT, handleThemeChange)
            return () => {
                stopFollowingSystem()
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
                    manualTheme = detail
                    startTransition(() => {
                        setCurrentToggleState(detail)
                    })
                }
            }

            const stopFollowingSystem = followSystemTheme(setCurrentToggleState)
            window.addEventListener(THEME_CHANGE_EVENT, handleThemeChange)
            return () => {
                stopFollowingSystem()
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
