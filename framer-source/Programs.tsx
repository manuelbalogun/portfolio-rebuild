/* Created by Nur Mohammad From Rayso Studio */
import * as React from "react"
import { addPropertyControls, ControlType, useIsStaticRenderer } from "framer"

/* =========================================================
   DESIGN SYSTEM TEXT STYLES
   Mirrors the project's Framer text styles.
   Each key becomes an option in the "Style" dropdowns.
   - style   = Desktop values
   - tablet  = overrides at the Tablet breakpoint
   - mobile  = overrides at the Phone breakpoint
   - Choose "Custom" in the dropdown to use the font picker instead.
========================================================= */

const TEXT_STYLES: Record<
    string,
    {
        label: string
        style: React.CSSProperties
        tablet?: React.CSSProperties
        mobile?: React.CSSProperties
    }
> = {
    heading5: {
        label: "Heading 5",
        style: {
            fontFamily: '"DM Sans", sans-serif',
            fontSize: "22px",
            fontWeight: 600,
            lineHeight: 1.4,
            letterSpacing: "-0.03em",
        },
        tablet: { fontSize: "20px" },
        mobile: { fontSize: "16px" },
    },
    body18: {
        label: "Body 18",
        style: {
            fontFamily: '"DM Sans", sans-serif',
            fontSize: "18px",
            fontWeight: 400,
            lineHeight: 1.8,
            letterSpacing: "-0.03em",
        },
        tablet: { fontSize: "16px" },
        mobile: { fontSize: "14px" },
    },
}

/* Screen-width breakpoints, matching Framer's defaults
   (Desktop 1200 / Tablet 810 / Phone 390) */
const BREAKPOINTS = {
    tablet: 1199, // Tablet: 810–1199px
    mobile: 809, // Phone: 809px and below
}

const PRESET_PREFIX = "pgm-ts-"
const BP_PREFIX = "pgm-bp-"

const STYLE_KEYS = Object.keys(TEXT_STYLES)
const STYLE_OPTIONS = [...STYLE_KEYS, "custom"]
const STYLE_TITLES = [...STYLE_KEYS.map((k) => TEXT_STYLES[k].label), "Custom"]

function toCss(style: React.CSSProperties = {}) {
    return Object.entries(style)
        .map(
            ([key, value]) =>
                `${key.replace(/[A-Z]/g, (m) => "-" + m.toLowerCase())}:${value}`
        )
        .join(";")
}

/* Full style at each breakpoint (tablet inherits desktop, phone inherits tablet) */
function presetLevels(key: string) {
    const { style, tablet = {}, mobile = {} } = TEXT_STYLES[key]
    return {
        desktop: style,
        tablet: { ...style, ...tablet },
        mobile: { ...style, ...tablet, ...mobile },
    }
}

/* One CSS class per preset:
   - "auto" follows screen width via media queries
   - "desktop" / "tablet" / "mobile" force that size */
const PRESET_CSS = STYLE_KEYS.map((key) => {
    const lv = presetLevels(key)
    const cls = `.${PRESET_PREFIX}${key}`
    return [
        `${cls}{${toCss(lv.desktop)}}`,
        `@media (max-width:${BREAKPOINTS.tablet}px){.${BP_PREFIX}auto ${cls}{${toCss(lv.tablet)}}}`,
        `@media (max-width:${BREAKPOINTS.mobile}px){.${BP_PREFIX}auto ${cls}{${toCss(lv.mobile)}}}`,
        `.${BP_PREFIX}desktop ${cls}{${toCss(lv.desktop)}}`,
        `.${BP_PREFIX}tablet ${cls}{${toCss(lv.tablet)}}`,
        `.${BP_PREFIX}mobile ${cls}{${toCss(lv.mobile)}}`,
    ].join("")
}).join("")

type ResolvedFont = {
    className?: string
    style: React.CSSProperties
}

function resolveFont(
    source: string | undefined,
    custom: React.CSSProperties
): ResolvedFont {
    if (source && source !== "custom" && TEXT_STYLES[source]) {
        return { className: `${PRESET_PREFIX}${source}`, style: {} }
    }
    return { style: custom || {} }
}

/* =========================================================
   TYPES
========================================================= */

type ResponsiveImage = {
    src?: string
    srcSet?: string
    alt?: string
}

type Program = {
    title: string
    description: string
    /* Shown in the panel as "Number / Label" (e.g. "01" or "4 weeks").
       The key stays "duration" so existing instances keep their content. */
    duration: string

    iconMode: "emoji" | "image" | "none"
    icon: string
    iconImage?: ResponsiveImage
    keepColors?: boolean
}

type Props = {
    programs: Program[]
    layout: {
        maxWidth: number
        desktopColumns: number
        tabletColumns: number
        mobileColumns: number
        gap: number
    }
    spacing: {
        sectionPadding: string
        cardPadding: string
        cardRadius: string
        cardMinHeight: number
    }
    colors: {
        backgroundColor: string
        cardBackground: string
        cardTitleColor: string
        descriptionColor: string
        accentColor: string
    }
    border: {
        borderWidth: number
        borderStyle: "solid" | "dashed" | "dotted" | "double"
        borderColor: string
    }
    hoverBorderColor: string
    textBreakpoint: "auto" | "desktop" | "tablet" | "mobile"
    cardTitleStyle: string
    descriptionStyle: string
    durationStyle: string
    cardTitleFont: React.CSSProperties
    descriptionFont: React.CSSProperties
    durationFont: React.CSSProperties
    iconStyle: {
        showIcons: boolean
        iconSize: number
        iconRadius: number
        iconBackground: string
        iconImageScale: number
        iconTint: boolean
        iconTintColor: string
    }
    content: {
        showDuration: boolean
    }
    hover: {
        enableHover: boolean
        enableShimmer: boolean
        hoverLift: number
        hoverGlow: number
        hoverCardBackground: string
        hoverGlowColor: string
        hoverShimmerColor: string
    }
    entrance: {
        enableEntrance: boolean
        entranceDistance: number
        entranceDuration: number
        entranceStagger: number
    }
    accessibility: {
        reducedMotion: boolean
    }
}

/* =========================================================
   DEFAULT CONTENT
========================================================= */

const defaultPrograms: Program[] = [
    {
        title: "Smart Automation",
        description:
            "Automate repetitive tasks and keep your workflow running smoothly.",
        duration: "01",
        iconMode: "emoji",
        icon: "⚙️",
        iconImage: {},
    },
    {
        title: "Fast Performance",
        description:
            "Build fast, responsive experiences that feel smooth across every device.",
        duration: "02",
        iconMode: "emoji",
        icon: "⚡",
        iconImage: {},
    },
    {
        title: "Easy Integration",
        description:
            "Connect your favorite tools and bring your entire workflow together.",
        duration: "03",
        iconMode: "emoji",
        icon: "🔗",
        iconImage: {},
    },
    {
        title: "Real-time Analytics",
        description:
            "Track important metrics and understand how your product is performing.",
        duration: "04",
        iconMode: "emoji",
        icon: "📈",
        iconImage: {},
    },
    {
        title: "Team Collaboration",
        description:
            "Work together, share ideas, and keep projects moving forward.",
        duration: "05",
        iconMode: "emoji",
        icon: "👥",
        iconImage: {},
    },
    {
        title: "Reliable Workflow",
        description:
            "Create consistent processes that help your team work more efficiently.",
        duration: "06",
        iconMode: "emoji",
        icon: "🛡️",
        iconImage: {},
    },
]

/* =========================================================
   HELPERS
========================================================= */

function getColumns(
    width: number,
    desktop: number,
    tablet: number,
    mobile: number
) {
    if (width >= 900) return Math.max(1, desktop)
    if (width >= 600) return Math.max(1, tablet)
    return Math.max(1, mobile)
}

/* =========================================================
   MAIN COMPONENT
========================================================= */

export default function Programs(props: Props) {
    const {
        programs = defaultPrograms,
        layout,
        spacing,
        colors,
        border,
        hoverBorderColor,
        textBreakpoint = "auto",
        cardTitleStyle = "custom",
        descriptionStyle = "custom",
        durationStyle = "custom",
        cardTitleFont: cardTitleCustom,
        descriptionFont: descriptionCustom,
        durationFont: durationCustom,
        iconStyle,
        content,
        hover,
        entrance,
        accessibility,
    } = props

    const { maxWidth, desktopColumns, tabletColumns, mobileColumns, gap } =
        layout

    const { sectionPadding, cardPadding, cardRadius, cardMinHeight } = spacing

    const {
        backgroundColor,
        cardBackground,
        cardTitleColor,
        descriptionColor,
        accentColor,
    } = colors

    const cardBorder = border
    const {
        showIcons,
        iconSize,
        iconRadius,
        iconBackground,
        iconImageScale = 60,
        iconTint = false,
        iconTintColor = "#FFFFFF",
    } = iconStyle
    const { showDuration } = content
    const {
        enableHover,
        enableShimmer,
        hoverLift,
        hoverGlow,
        hoverCardBackground,
        hoverGlowColor,
        hoverShimmerColor,
    } = hover
    const {
        enableEntrance,
        entranceDistance,
        entranceDuration,
        entranceStagger,
    } = entrance
    const { reducedMotion } = accessibility

    /* Design-system preset (CSS class), or the custom font picker value */
    const cardTitleFont = resolveFont(cardTitleStyle, cardTitleCustom)
    const descriptionFont = resolveFont(descriptionStyle, descriptionCustom)
    const durationFont = resolveFont(durationStyle, durationCustom)

    /* True on the Framer canvas and during static export */
    const isStatic = useIsStaticRenderer()

    const containerRef = React.useRef<HTMLDivElement>(null)
    const [containerWidth, setContainerWidth] = React.useState(1200)
    const [prefersReducedMotion, setPrefersReducedMotion] =
        React.useState(false)

    /* Container resize detection */
    React.useEffect(() => {
        const element = containerRef.current
        if (!element) return

        const updateSize = () => {
            setContainerWidth(element.getBoundingClientRect().width)
        }

        updateSize()
        const observer = new ResizeObserver(updateSize)
        observer.observe(element)
        return () => observer.disconnect()
    }, [])

    /* System reduced-motion detection */
    React.useEffect(() => {
        if (typeof window === "undefined") return

        const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)")
        const update = () => {
            setPrefersReducedMotion(mediaQuery.matches)
        }

        update()
        mediaQuery.addEventListener?.("change", update)
        return () => {
            mediaQuery.removeEventListener?.("change", update)
        }
    }, [])

    /* Static renderer: no animations or effects, plain styled cards only */
    const motionDisabled = isStatic || reducedMotion || prefersReducedMotion

    const columns = getColumns(
        containerWidth,
        desktopColumns,
        tabletColumns,
        mobileColumns
    )

    return (
        <section
            className={`${BP_PREFIX}${textBreakpoint}`}
            style={{
                ...styles.section,
                backgroundColor,
                padding: sectionPadding,
            }}
        >
            <style dangerouslySetInnerHTML={{ __html: PRESET_CSS }} />

            <div
                ref={containerRef}
                style={{
                    ...styles.container,
                    maxWidth,
                }}
            >
                <div
                    style={{
                        ...styles.grid,
                        gap,
                        paddingTop:
                            enableHover && !motionDisabled ? hoverLift : 0,
                        gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))`,
                    }}
                >
                    {programs.map((program, index) => (
                        <ProgramCard
                            key={`${program.title}-${index}`}
                            program={program}
                            index={index}
                            cardPadding={cardPadding}
                            cardRadius={cardRadius}
                            cardMinHeight={cardMinHeight}
                            cardBackground={cardBackground}
                            cardBorder={cardBorder}
                            cardTitleColor={cardTitleColor}
                            descriptionColor={descriptionColor}
                            accentColor={accentColor}
                            cardTitleFont={cardTitleFont}
                            descriptionFont={descriptionFont}
                            durationFont={durationFont}
                            showIcons={showIcons}
                            showDuration={showDuration}
                            iconSize={iconSize}
                            iconRadius={iconRadius}
                            iconBackground={iconBackground}
                            iconImageScale={iconImageScale}
                            iconTint={iconTint}
                            iconTintColor={iconTintColor}
                            enableHover={enableHover}
                            enableShimmer={enableShimmer}
                            hoverLift={hoverLift}
                            hoverGlow={hoverGlow}
                            hoverCardBackground={hoverCardBackground}
                            hoverGlowColor={hoverGlowColor}
                            hoverShimmerColor={hoverShimmerColor}
                            hoverBorderColor={hoverBorderColor}
                            enableEntrance={enableEntrance}
                            entranceDistance={entranceDistance}
                            entranceDuration={entranceDuration}
                            entranceStagger={entranceStagger}
                            motionDisabled={motionDisabled}
                        />
                    ))}
                </div>
            </div>
        </section>
    )
}

/* =========================================================
   PROGRAM CARD
========================================================= */

function ProgramCard({
    program,
    index,
    cardPadding,
    cardRadius,
    cardMinHeight,
    cardBackground,
    cardBorder,
    cardTitleColor,
    descriptionColor,
    accentColor,
    cardTitleFont,
    descriptionFont,
    durationFont,
    showIcons,
    showDuration,
    iconSize,
    iconRadius,
    iconBackground,
    iconImageScale,
    iconTint,
    iconTintColor,
    enableHover,
    enableShimmer,
    hoverLift,
    hoverGlow,
    hoverCardBackground,
    hoverGlowColor,
    hoverShimmerColor,
    hoverBorderColor,
    enableEntrance,
    entranceDistance,
    entranceDuration,
    entranceStagger,
    motionDisabled,
}: {
    program: Program
    index: number
    cardPadding: string
    cardRadius: string
    cardMinHeight: number
    cardBackground: string
    cardBorder: {
        borderWidth: number
        borderStyle: "solid" | "dashed" | "dotted" | "double"
        borderColor: string
    }
    cardTitleColor: string
    descriptionColor: string
    accentColor: string
    cardTitleFont: ResolvedFont
    descriptionFont: ResolvedFont
    durationFont: ResolvedFont
    showIcons: boolean
    showDuration: boolean
    iconSize: number
    iconRadius: number
    iconBackground: string
    iconImageScale: number
    iconTint: boolean
    iconTintColor: string
    enableHover: boolean
    enableShimmer: boolean
    hoverLift: number
    hoverGlow: number
    hoverCardBackground: string
    hoverGlowColor: string
    hoverShimmerColor: string
    hoverBorderColor: string
    enableEntrance: boolean
    entranceDistance: number
    entranceDuration: number
    entranceStagger: number
    motionDisabled: boolean
}) {
    const [hovered, setHovered] = React.useState(false)
    const [entered, setEntered] = React.useState(!enableEntrance)

    React.useEffect(() => {
        if (!enableEntrance || motionDisabled) {
            setEntered(true)
            return
        }
        const frame = requestAnimationFrame(() => setEntered(true))
        return () => cancelAnimationFrame(frame)
    }, [enableEntrance, motionDisabled])

    const canAnimate = !motionDisabled
    const interactive = enableHover && canAnimate
    const shouldLift = interactive && hovered
    const entranceDelay = index * entranceStagger

    const cardStyle: React.CSSProperties = {
        ...styles.card,
        padding: cardPadding,
        borderRadius: cardRadius,
        minHeight: cardMinHeight > 0 ? cardMinHeight : undefined,
        background: shouldLift ? hoverCardBackground : cardBackground,
        borderWidth: cardBorder.borderWidth,
        borderStyle: cardBorder.borderStyle,
        borderColor: shouldLift ? hoverBorderColor : cardBorder.borderColor,
        transform: shouldLift
            ? `translateY(-${hoverLift}px)`
            : enableEntrance && canAnimate && !entered
              ? `translateY(${entranceDistance}px)`
              : "translateY(0)",
        boxShadow: shouldLift
            ? `0 0 ${hoverGlow}px ${hoverGlowColor}`
            : "0 0 0 rgba(0,0,0,0)",
        transition: canAnimate
            ? `
                transform ${entranceDuration}s cubic-bezier(0.22,1,0.36,1),
                box-shadow 400ms ease,
                background 400ms ease,
                border-color 400ms ease
            `
            : "none",
        transitionDelay:
            enableEntrance && canAnimate ? `${entranceDelay}s` : "0s",
        cursor: "default",
    }

    return (
        <article
            style={cardStyle}
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
        >
            {/* SHIMMER */}
            {enableShimmer && canAnimate && (
                <span
                    aria-hidden="true"
                    style={{
                        ...styles.shimmer,
                        background: `linear-gradient(90deg, transparent 0%, ${hoverShimmerColor} 50%, transparent 100%)`,
                        opacity: hovered ? 1 : 0,
                        transform: hovered
                            ? "translateX(220%) skewX(-18deg)"
                            : "translateX(-120%) skewX(-18deg)",
                    }}
                />
            )}

            <div style={styles.cardContent}>
                {/* ICON */}
                {showIcons && program.iconMode !== "none" && (
                    <div
                        aria-hidden="true"
                        style={{
                            ...styles.icon,
                            width: iconSize,
                            height: iconSize,
                            borderRadius: iconRadius,
                            background: iconBackground,
                            color: accentColor,
                        }}
                    >
                        {program.iconMode === "image" &&
                        program.iconImage?.src ? (
                            iconTint && !program.keepColors ? (
                                <div
                                    style={{
                                        width: `${iconImageScale}%`,
                                        height: `${iconImageScale}%`,
                                        backgroundColor: iconTintColor,
                                        WebkitMaskImage: `url("${program.iconImage.src}")`,
                                        maskImage: `url("${program.iconImage.src}")`,
                                        WebkitMaskSize: "contain",
                                        maskSize: "contain",
                                        WebkitMaskRepeat: "no-repeat",
                                        maskRepeat: "no-repeat",
                                        WebkitMaskPosition: "center",
                                        maskPosition: "center",
                                    }}
                                />
                            ) : (
                                <img
                                    src={program.iconImage.src}
                                    srcSet={program.iconImage.srcSet}
                                    alt=""
                                    style={{
                                        width: `${iconImageScale}%`,
                                        height: `${iconImageScale}%`,
                                        objectFit: "contain",
                                        display: "block",
                                    }}
                                />
                            )
                        ) : (
                            <span
                                style={{
                                    fontSize: Math.max(18, iconSize * 0.48),
                                    lineHeight: 1,
                                }}
                            >
                                {program.icon}
                            </span>
                        )}
                    </div>
                )}

                {/* TITLE */}
                {program.title && (
                    <h3
                        className={cardTitleFont.className}
                        style={{
                            ...styles.cardTitle,
                            ...cardTitleFont.style,
                            color: cardTitleColor,
                        }}
                    >
                        {program.title}
                    </h3>
                )}

                {/* DESCRIPTION */}
                {program.description && (
                    <p
                        className={descriptionFont.className}
                        style={{
                            ...styles.cardDescription,
                            ...descriptionFont.style,
                            color: descriptionColor,
                        }}
                    >
                        {program.description}
                    </p>
                )}

                {/* NUMBER / LABEL */}
                {showDuration && program.duration && (
                    <span
                        className={durationFont.className}
                        style={{
                            ...styles.duration,
                            ...durationFont.style,
                            color: accentColor,
                        }}
                    >
                        {program.duration}
                    </span>
                )}
            </div>
        </article>
    )
}

/* =========================================================
   STYLES
   (No font properties here, so preset classes aren't overridden)
========================================================= */

const styles: Record<string, React.CSSProperties> = {
    section: {
        width: "100%",
        minWidth: 0,
        boxSizing: "border-box",
        overflow: "visible",
        color: "#FFFFFF",
    },
    container: {
        width: "100%",
        margin: "0 auto",
        boxSizing: "border-box",
    },
    grid: {
        width: "100%",
        display: "grid",
        alignItems: "stretch",
        boxSizing: "border-box",
    },
    card: {
        position: "relative",
        width: "100%",
        minWidth: 0,
        boxSizing: "border-box",
        overflow: "hidden",
        isolation: "isolate",
    },
    cardContent: {
        position: "relative",
        zIndex: 2,
        height: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-start",
    },
    icon: {
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexShrink: 0,
        marginBottom: 22,
        overflow: "hidden",
        boxSizing: "border-box",
    },
    cardTitle: {
        width: "100%",
        margin: 0,
    },
    cardDescription: {
        width: "100%",
        margin: "12px 0 20px",
    },
    duration: {
        display: "inline-block",
        marginTop: "auto",
    },
    shimmer: {
        position: "absolute",
        top: "-20%",
        left: "-20%",
        width: "45%",
        height: "140%",
        zIndex: 1,
        pointerEvents: "none",
        transform: "translateX(-120%) skewX(-18deg)",
        transition:
            "transform 900ms cubic-bezier(0.22,1,0.36,1), opacity 250ms ease",
    },
}

/* =========================================================
   DEFAULT PROPS
========================================================= */

Programs.defaultProps = {
    programs: defaultPrograms,
    layout: {
        maxWidth: 1200,
        desktopColumns: 3,
        tabletColumns: 2,
        mobileColumns: 1,
        gap: 24,
    },
    spacing: {
        sectionPadding: "80px 20px",
        cardPadding: "30px",
        cardRadius: "16px",
        cardMinHeight: 0,
    },
    colors: {
        backgroundColor: "transparent",
        cardBackground: "#161616",
        cardTitleColor: "#FFFFFF",
        descriptionColor: "#CCCCCC",
        accentColor: "#FF3C3C",
    },
    border: {
        borderWidth: 1,
        borderStyle: "solid",
        borderColor: "rgba(255,255,255,0.06)",
    },
    hoverBorderColor: "rgba(255,60,60,0.28)",
    textBreakpoint: "auto",
    cardTitleStyle: "custom",
    descriptionStyle: "custom",
    durationStyle: "custom",
    cardTitleFont: {
        fontSize: "21px",
        fontWeight: 600,
        lineHeight: 1.25,
        letterSpacing: "-0.025em",
    },
    descriptionFont: {
        fontSize: "15px",
        fontWeight: 400,
        lineHeight: 1.7,
    },
    durationFont: {
        fontSize: "14px",
        fontWeight: 600,
        lineHeight: 1.4,
    },
    iconStyle: {
        showIcons: true,
        iconSize: 52,
        iconRadius: 14,
        iconBackground: "rgba(255,60,60,0.08)",
        iconImageScale: 60,
        iconTint: false,
        iconTintColor: "#FFFFFF",
    },
    content: {
        showDuration: true,
    },
    hover: {
        enableHover: true,
        enableShimmer: true,
        hoverLift: 8,
        hoverGlow: 20,
        hoverCardBackground: "#1E1E1E",
        hoverGlowColor: "rgba(59,130,246,0.18)",
        hoverShimmerColor: "rgba(255,60,60,0.16)",
    },
    entrance: {
        enableEntrance: false,
        entranceDistance: 12,
        entranceDuration: 0.6,
        entranceStagger: 0.06,
    },
    accessibility: {
        reducedMotion: false,
    },
}

/* =========================================================
   PROPERTY CONTROLS
========================================================= */

addPropertyControls(Programs, {
    /* CONTENT */
    programs: {
        type: ControlType.Array,
        title: "Cards",
        maxCount: 12,
        control: {
            type: ControlType.Object,
            controls: {
                title: {
                    type: ControlType.String,
                    title: "Title",
                    defaultValue: "Program",
                    maxLength: 60,
                },
                description: {
                    type: ControlType.String,
                    title: "Description",
                    displayTextArea: true,
                    defaultValue: "Program description",
                    maxLength: 200,
                },
                duration: {
                    type: ControlType.String,
                    title: "Number / Label",
                    defaultValue: "01",
                    maxLength: 30,
                },
                iconMode: {
                    type: ControlType.Enum,
                    title: "Icon",
                    options: ["emoji", "image", "none"],
                    optionTitles: ["Emoji", "Image", "None"],
                    defaultValue: "emoji",
                },
                icon: {
                    type: ControlType.String,
                    title: "Emoji",
                    defaultValue: "⚙️",
                    maxLength: 4,
                    hidden(props) {
                        return props.iconMode !== "emoji"
                    },
                },
                iconImage: {
                    type: ControlType.ResponsiveImage,
                    title: "Image",
                    hidden(props) {
                        return props.iconMode !== "image"
                    },
                },
                keepColors: {
                    type: ControlType.Boolean,
                    title: "Colors",
                    enabledTitle: "Original",
                    disabledTitle: "Tinted",
                    defaultValue: false,
                    hidden(props) {
                        return props.iconMode !== "image"
                    },
                },
            },
        },
        defaultValue: defaultPrograms,
    },

    /* LAYOUT */
    layout: {
        type: ControlType.Object,
        title: "Layout",
        buttonTitle: "Layout",
        icon: "layout",
        controls: {
            maxWidth: {
                type: ControlType.Number,
                title: "Max Width",
                min: 600,
                max: 1600,
                step: 10,
                unit: "px",
                defaultValue: 1200,
            },
            desktopColumns: {
                type: ControlType.Number,
                title: "Desktop",
                min: 1,
                max: 4,
                step: 1,
                displayStepper: true,
                defaultValue: 3,
            },
            tabletColumns: {
                type: ControlType.Number,
                title: "Tablet",
                min: 1,
                max: 3,
                step: 1,
                displayStepper: true,
                defaultValue: 2,
            },
            mobileColumns: {
                type: ControlType.Number,
                title: "Mobile",
                min: 1,
                max: 2,
                step: 1,
                displayStepper: true,
                defaultValue: 1,
            },
            gap: {
                type: ControlType.Number,
                title: "Gap",
                min: 0,
                max: 80,
                step: 1,
                unit: "px",
                defaultValue: 24,
            },
        },
    },

    /* SPACING */
    spacing: {
        type: ControlType.Object,
        title: "Spacing",
        buttonTitle: "Spacing",
        icon: "object",
        controls: {
            sectionPadding: {
                type: ControlType.Padding,
                title: "Section",
                defaultValue: "80px 20px",
            },
            cardPadding: {
                type: ControlType.Padding,
                title: "Card",
                defaultValue: "30px",
            },
            cardRadius: {
                type: ControlType.BorderRadius,
                title: "Radius",
                defaultValue: "16px",
            },
            cardMinHeight: {
                type: ControlType.Number,
                title: "Min Height",
                min: 0,
                max: 500,
                step: 5,
                unit: "px",
                defaultValue: 0,
            },
        },
    },

    /* COLORS */
    colors: {
        type: ControlType.Object,
        title: "Colors",
        buttonTitle: "Colors",
        icon: "color",
        controls: {
            backgroundColor: {
                type: ControlType.Color,
                title: "Background",
                defaultValue: "transparent",
            },
            cardBackground: {
                type: ControlType.Color,
                title: "Card",
                defaultValue: "#161616",
            },
            cardTitleColor: {
                type: ControlType.Color,
                title: "Card Title",
                defaultValue: "#FFFFFF",
            },
            descriptionColor: {
                type: ControlType.Color,
                title: "Description",
                defaultValue: "#CCCCCC",
            },
            accentColor: {
                type: ControlType.Color,
                title: "Accent",
                defaultValue: "#FF3C3C",
            },
        },
    },

    /* CARD BORDER */
    border: {
        type: ControlType.Border,
        title: "Card Border",
        defaultValue: {
            borderWidth: 1,
            borderStyle: "solid",
            borderColor: "rgba(255,255,255,0.06)",
        },
    },
    hoverBorderColor: {
        type: ControlType.Color,
        title: "Hover Border",
        defaultValue: "rgba(255,60,60,0.28)",
    },

    /* TYPOGRAPHY */
    textBreakpoint: {
        type: ControlType.Enum,
        title: "Text Size",
        options: ["auto", "desktop", "tablet", "mobile"],
        optionTitles: ["Auto", "Desktop", "Tablet", "Phone"],
        defaultValue: "auto",
        hidden(props) {
            return (
                props.cardTitleStyle === "custom" &&
                props.descriptionStyle === "custom" &&
                props.durationStyle === "custom"
            )
        },
    },
    cardTitleStyle: {
        type: ControlType.Enum,
        title: "Title Style",
        options: STYLE_OPTIONS,
        optionTitles: STYLE_TITLES,
        defaultValue: "custom",
    },
    cardTitleFont: {
        type: ControlType.Font,
        title: "Card Title Font",
        hidden(props) {
            return props.cardTitleStyle !== "custom"
        },
        defaultValue: {
            fontSize: "21px",
            fontWeight: 600,
            lineHeight: 1.25,
            letterSpacing: "-0.025em",
        },
        defaultFontType: "sans-serif",
        defaultFontSize: "21px",
        displayFontSize: true,
        controls: "extended",
    },
    descriptionStyle: {
        type: ControlType.Enum,
        title: "Desc. Style",
        options: STYLE_OPTIONS,
        optionTitles: STYLE_TITLES,
        defaultValue: "custom",
    },
    descriptionFont: {
        type: ControlType.Font,
        title: "Description Font",
        hidden(props) {
            return props.descriptionStyle !== "custom"
        },
        defaultValue: {
            fontSize: "15px",
            fontWeight: 400,
            lineHeight: 1.7,
        },
        defaultFontType: "sans-serif",
        defaultFontSize: "15px",
        displayFontSize: true,
        controls: "basic",
    },
    durationStyle: {
        type: ControlType.Enum,
        title: "Label Style",
        options: STYLE_OPTIONS,
        optionTitles: STYLE_TITLES,
        defaultValue: "custom",
    },
    durationFont: {
        type: ControlType.Font,
        title: "Label Font",
        hidden(props) {
            return props.durationStyle !== "custom"
        },
        defaultValue: {
            fontSize: "14px",
            fontWeight: 600,
            lineHeight: 1.4,
        },
        defaultFontType: "sans-serif",
        defaultFontSize: "14px",
        displayFontSize: true,
        controls: "basic",
    },

    /* ICONS */
    iconStyle: {
        type: ControlType.Object,
        title: "Icon Style",
        buttonTitle: "Icon Style",
        icon: "object",
        controls: {
            showIcons: {
                type: ControlType.Boolean,
                title: "Show",
                enabledTitle: "Yes",
                disabledTitle: "No",
                defaultValue: true,
            },
            iconSize: {
                type: ControlType.Number,
                title: "Size",
                min: 24,
                max: 100,
                step: 1,
                unit: "px",
                defaultValue: 52,
            },
            iconImageScale: {
                type: ControlType.Number,
                title: "Image Scale",
                min: 10,
                max: 100,
                step: 1,
                unit: "%",
                defaultValue: 60,
            },
            iconTint: {
                type: ControlType.Boolean,
                title: "Tint Images",
                enabledTitle: "On",
                disabledTitle: "Off",
                defaultValue: false,
            },
            iconTintColor: {
                type: ControlType.Color,
                title: "Image Color",
                defaultValue: "#FFFFFF",
                hidden(props) {
                    return !props.iconTint
                },
            },
            iconRadius: {
                type: ControlType.Number,
                title: "Radius",
                min: 0,
                max: 50,
                step: 1,
                unit: "px",
                defaultValue: 14,
            },
            iconBackground: {
                type: ControlType.Color,
                title: "Background",
                defaultValue: "rgba(255,60,60,0.08)",
            },
        },
    },

    /* CONTENT TOGGLES */
    content: {
        type: ControlType.Object,
        title: "Content",
        buttonTitle: "Content",
        icon: "object",
        controls: {
            showDuration: {
                type: ControlType.Boolean,
                title: "Number / Label",
                enabledTitle: "Show",
                disabledTitle: "Hide",
                defaultValue: true,
            },
        },
    },

    /* HOVER */
    hover: {
        type: ControlType.Object,
        title: "Hover",
        buttonTitle: "Hover",
        icon: "interact",
        controls: {
            enableHover: {
                type: ControlType.Boolean,
                title: "Effect",
                enabledTitle: "On",
                disabledTitle: "Off",
                defaultValue: true,
            },
            enableShimmer: {
                type: ControlType.Boolean,
                title: "Shimmer",
                enabledTitle: "On",
                disabledTitle: "Off",
                defaultValue: true,
            },
            hoverLift: {
                type: ControlType.Number,
                title: "Lift",
                min: 0,
                max: 24,
                step: 1,
                unit: "px",
                defaultValue: 8,
            },
            hoverGlow: {
                type: ControlType.Number,
                title: "Glow",
                min: 0,
                max: 60,
                step: 1,
                unit: "px",
                defaultValue: 20,
            },
            hoverCardBackground: {
                type: ControlType.Color,
                title: "Hover Card",
                defaultValue: "#1E1E1E",
            },
            hoverGlowColor: {
                type: ControlType.Color,
                title: "Hover Glow",
                defaultValue: "rgba(59,130,246,0.18)",
            },
            hoverShimmerColor: {
                type: ControlType.Color,
                title: "Hover Shimmer",
                defaultValue: "rgba(255,60,60,0.16)",
            },
        },
    },

    /* ENTRANCE */
    entrance: {
        type: ControlType.Object,
        title: "Entrance",
        buttonTitle: "Entrance",
        icon: "interact",
        controls: {
            enableEntrance: {
                type: ControlType.Boolean,
                title: "Animation",
                enabledTitle: "On",
                disabledTitle: "Off",
                defaultValue: false,
            },
            entranceDistance: {
                type: ControlType.Number,
                title: "Distance",
                min: 0,
                max: 80,
                step: 1,
                unit: "px",
                defaultValue: 12,
                hidden(props) {
                    return props.enableEntrance === false
                },
            },
            entranceDuration: {
                type: ControlType.Number,
                title: "Duration",
                min: 0.1,
                max: 2,
                step: 0.05,
                unit: "s",
                defaultValue: 0.6,
                hidden(props) {
                    return props.enableEntrance === false
                },
            },
            entranceStagger: {
                type: ControlType.Number,
                title: "Stagger",
                min: 0,
                max: 0.3,
                step: 0.01,
                unit: "s",
                defaultValue: 0.06,
                hidden(props) {
                    return props.enableEntrance === false
                },
            },
        },
    },

    /* ACCESSIBILITY */
    accessibility: {
        type: ControlType.Object,
        title: "Accessibility",
        buttonTitle: "Accessibility",
        icon: "object",
        controls: {
            reducedMotion: {
                type: ControlType.Boolean,
                title: "Reduce Motion",
                enabledTitle: "On",
                disabledTitle: "Off",
                defaultValue: false,
            },
        },
    },
})

