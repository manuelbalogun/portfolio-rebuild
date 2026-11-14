import * as React from "react"
import { createPortal } from "react-dom"
import { motion, useReducedMotion } from "framer-motion"
import { addPropertyControls, ControlType, RenderTarget } from "framer"

type MenuLink = { label: string; href: string }
type Props = { links?: MenuLink[]; resume?: string; style?: React.CSSProperties; showOpenOnCanvas?: boolean }

const defaultLinks = [
    { label: "about", href: "/about" },
    { label: "work", href: "/work" },
    { label: "history", href: "/history" },
    { label: "writing", href: "/writing" },
    { label: "contact", href: "/contact" },
]
const resumeUrl = "https://drive.google.com/file/d/1AI8kH_4PX4sk9ctK2D1KClXD8ojAzzww/view"
const mark = "M 10.904 17.5 C 20.346 17.5 28 25.154 28 34.595 C 28 44.037 20.346 51.689 10.905 51.689 C 7.473 51.695 4.12 50.662 1.285 48.727 C -0.359 47.606 -0.299 45.312 0.755 43.623 C 2.443 40.915 3.336 37.787 3.331 34.595 C 3.336 31.404 2.443 28.275 0.755 25.566 C -0.299 23.877 -0.36 21.583 1.285 20.461 C 4.119 18.527 7.472 17.494 10.904 17.5 Z"
const button: React.CSSProperties = { display: "grid", placeItems: "center", width: 44, height: 50, border: 0, padding: 0, background: "transparent", color: "inherit", cursor: "pointer" }

function MenuGlyph({ expanded, animateIn = false }: { expanded: boolean; animateIn?: boolean }) {
    const reduce = useReducedMotion()
    const transition = { duration: reduce ? 0 : 0.18, ease: "easeInOut" as const }
    const top = expanded ? "M6.8847 -1.5153L24.6153 16.2153" : "M3.2125 0.8L28.2875 0.8"
    const bottom = expanded ? "M6.8847 16.2153L24.6153 -1.5153" : "M3.2125 13.9L28.2875 13.9"
    return (
        <svg width="31.5" height="14.7" viewBox="0 0 31.5 14.7" style={{ overflow: "visible" }} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
            <motion.path initial={animateIn ? { d: "M3.2125 0.8L28.2875 0.8" } : false} animate={{ d: top }} transition={transition} />
            <motion.path initial={animateIn ? { d: "M3.2125 13.9L28.2875 13.9" } : false} animate={{ d: bottom }} transition={transition} />
        </svg>
    )
}

/**
 * @framerSupportedLayoutWidth fixed
 * @framerSupportedLayoutHeight fixed
 */
export default function PhoneMenu({ links = defaultLinks, resume = resumeUrl, style, showOpenOnCanvas = false }: Props) {
    const [open, setOpen] = React.useState(false)
    const [closing, setClosing] = React.useState(false)
    const [headerPosition, setHeaderPosition] = React.useState({ left: 19, top: 20 })
    const reduceMotion = useReducedMotion()
    const [dark, setDark] = React.useState(false)
    const [path, setPath] = React.useState("/")
    const trigger = React.useRef<HTMLButtonElement>(null)
    const dialog = React.useRef<HTMLDialogElement>(null)
    const id = React.useId()
    const canvasOpen = showOpenOnCanvas && RenderTarget.current() === RenderTarget.canvas

    React.useEffect(() => {
        if (!open) return
        const readLocation = () => setPath(window.location.pathname.replace(/\/+$/, "") || "/")
        const sync = () => setDark(document.documentElement.dataset.theme === "dark")
        const onTheme = (event: Event) => setDark((event as CustomEvent).detail === "dark")
        sync()
        readLocation()
        window.addEventListener("themeChange", onTheme)
        const root = document.documentElement
        const previousGutter = root.style.scrollbarGutter
        root.style.scrollbarGutter = "stable"
        const themeObserver = new MutationObserver(sync)
        themeObserver.observe(root, { attributes: true, attributeFilter: ["data-theme"] })
        const previous = document.body.style.overflow
        document.body.style.overflow = "hidden"
        dialog.current?.showModal()
        return () => {
            document.body.style.overflow = previous
            root.style.scrollbarGutter = previousGutter
            themeObserver.disconnect()
            window.removeEventListener("themeChange", onTheme)
        }
    }, [open])

    React.useEffect(() => {
        if (!open || typeof ResizeObserver === "undefined" || !trigger.current) return
        const observer = new ResizeObserver(() => {
            if (trigger.current?.getClientRects().length === 0) setOpen(false)
        })
        observer.observe(trigger.current)
        return () => observer.disconnect()
    }, [open])

    function alignHeader() {
        const bounds = trigger.current?.getBoundingClientRect()
        if (bounds && bounds.width) setHeaderPosition({ left: bounds.left, top: bounds.top })
    }

    React.useEffect(() => {
        if (!open) return
        window.addEventListener("resize", alignHeader)
        return () => window.removeEventListener("resize", alignHeader)
    }, [open])

    function followLink(event: React.MouseEvent<HTMLAnchorElement>, href: string) {
        if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
        if (event.currentTarget.target === "_blank") {
            window.setTimeout(finishClose, 0)
        } else {
            event.preventDefault()
            if (window.location.pathname === href) finishClose()
            else window.location.assign(href)
        }
    }

    function finishClose() {
        setClosing(false)
        dialog.current?.close()
        setOpen(false)
        requestAnimationFrame(() => trigger.current?.focus({ preventScroll: true }))
    }

    React.useEffect(() => {
        if (!closing) return
        const timer = window.setTimeout(finishClose, 180)
        return () => window.clearTimeout(timer)
    }, [closing])

    function close() {
        if (reduceMotion) finishClose()
        else setClosing(true)
    }

    function toggleTheme() {
        const next = dark ? "light" : "dark"
        setDark(next === "dark")
        try { window.sessionStorage.setItem("currentToggleState", next) } catch {}
        window.dispatchEvent(new CustomEvent("themeChange", { detail: next }))
    }

    const foreground = dark ? "#f0f0f0" : "#121212"
    const background = dark ? "#121212" : "#f0f0f0"
    const menuLinks = links.flatMap(link => {
        const href = link.href || defaultLinks.find(item => item.label === link.label)?.href
        return href ? [{ ...link, href }] : []
    })
    const content = (
        <div style={{ minHeight: canvasOpen ? 700 : "100%", boxSizing: "border-box", display: "flex", flexDirection: "column", padding: "0 0 max(22px, env(safe-area-inset-bottom))", background, color: foreground, fontFamily: '"DM Sans", sans-serif', letterSpacing: "-0.03em" }}>
            <header style={{ display: "grid", gridTemplateColumns: "1fr auto 1fr", alignItems: "center", height: 50, marginTop: headerPosition.top, marginInline: headerPosition.left }}>
                <button type="button" onClick={close} autoFocus={!canvasOpen} aria-label="Close menu" style={{ ...button, justifyItems: "start", color: dark ? "#bdbdbd" : "#5f5f5f" }}>
                    <MenuGlyph expanded={!closing} animateIn={!canvasOpen} />
                </button>
                <a href="/" onClick={event => followLink(event, "/")} aria-label="Homepage" style={{ color: "inherit", display: "grid", placeItems: "center", width: 44, height: 44 }}>
                    <svg width="20" height="25" viewBox="0 17 28 35" aria-hidden="true"><path fill="currentColor" d={mark}/></svg>
                </a>
                <button type="button" role="switch" aria-label="Dark mode" aria-checked={dark} onClick={toggleTheme} style={{ ...button, justifySelf: "end", width: 52 }}>
                    <span style={{ display: "flex", alignItems: "center", justifyContent: dark ? "flex-end" : "flex-start", width: 52, height: 28, padding: "2px 3px", transform: "scale(0.75)", transformOrigin: "right center", borderRadius: 99, background: dark ? "#282828" : "#dadada", boxSizing: "border-box" }}><span style={{ width: 24, height: 24, borderRadius: 99, background }}/></span>
                </button>
            </header>
            <nav aria-label="Main navigation" style={{ marginBlock: "auto", marginInline: 24, textAlign: "center" }}>
                {[...menuLinks, { label: "resume", href: resume || resumeUrl }].map(({ label, href }, index) => {
                    const external = index === menuLinks.length
                    const current = !external && (path === href || (href !== "/" && path.startsWith(href + "/")))
                    return (
                        <a key={href} href={href} onClick={event => followLink(event, href)} target={external ? "_blank" : undefined} rel={external ? "noopener noreferrer" : undefined} aria-current={current ? "page" : undefined}
                            style={{ display: "flex", alignItems: "center", justifyContent: "center", minHeight: "clamp(58px, 9dvh, 82px)", padding: "5px 0", boxSizing: "border-box", fontSize: "clamp(32px, 10vw, 44px)", letterSpacing: "-0.048em", fontWeight: 500, lineHeight: 1.05, color: "inherit", textDecoration: "none" }}>
                            <span style={{ position: "relative" }}>
                                {current && <span aria-hidden="true" style={{ position: "absolute", insetInlineEnd: "calc(100% + 11px)", top: "50%", transform: "translateY(-50%)", width: 9, height: 9, background: "currentColor" }}/>}
                            {label}{external && <span aria-hidden="true" style={{ position: "absolute", insetInlineStart: "calc(100% + 11px)", top: "50%", transform: "translateY(-50%)", fontSize: 20 }}>↗</span>}
                            </span>
                        </a>
                    )
                })}
            </nav>
            <footer aria-label="Contact links" style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", columnGap: 20, padding: "0 24px", fontSize: 16, lineHeight: "170%", letterSpacing: "normal" }}>
                {[
                    { label: "email", href: "mailto:manuelbalogun@gmail.com" },
                    { label: "linkedin", href: "https://linkedin.com/in/dejistudio" },
                    { label: "instagram", href: "https://instagram.com/dejistudio" },
                ].map(({ label, href }) => {
                    const external = href.startsWith("https:")
                    return (
                        <a key={href} href={href} target={external ? "_blank" : undefined} rel={external ? "noopener noreferrer" : undefined}
                            style={{ display: "inline-flex", alignItems: "center", minHeight: 44, color: dark ? "rgba(240, 240, 240, 0.6)" : "rgba(18, 18, 18, 0.6)", textDecoration: "underline", textUnderlineOffset: 4 }}>
                            {label}
                        </a>
                    )
                })}
            </footer>
        </div>
    )

    if (canvasOpen) return content
    return (
        <div style={{ width: 40, height: 50, color: "var(--token-98fe88db-ee3a-4ea8-b7f0-c43f1b098335, #121212)", ...style }}>
            <button ref={trigger} type="button" aria-label="Open menu" aria-expanded={open} aria-controls={open ? id : undefined} onClick={() => { alignHeader(); setOpen(true) }} style={{ ...button, width: "100%", justifyItems: "start" }}>
                <MenuGlyph expanded={false} />
            </button>
            {open && typeof document !== "undefined" && createPortal(
                <dialog ref={dialog} id={id} aria-label="Mobile menu" onCancel={event => { event.preventDefault(); close() }} style={{ position: "fixed", inset: 0, margin: 0, width: "100%", height: "100dvh", maxWidth: "none", maxHeight: "none", border: 0, padding: 0, overflowY: "auto", overscrollBehavior: "contain", background, color: foreground }}>
                    {content}
                </dialog>, document.body)}
        </div>
    )
}

addPropertyControls(PhoneMenu, {
    links: { type: ControlType.Array, title: "Links", defaultValue: defaultLinks, control: { type: ControlType.Object, controls: { label: { type: ControlType.String }, href: { type: ControlType.Link } } } },
    resume: { type: ControlType.Link, title: "Resume", defaultValue: resumeUrl },
    showOpenOnCanvas: { type: ControlType.Boolean, title: "Canvas Open", defaultValue: false },
})
