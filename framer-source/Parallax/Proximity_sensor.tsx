import * as React from "react"
import { motion, useMotionValue, useTransform } from "framer-motion"
import { addPropertyControls, ControlType } from "framer"

interface ParallaxProps {
    children: React.ReactNode
    intensity: number
}

export function ParallaxMouseMovement(props: ParallaxProps) {
    const { children, intensity } = props

    const x = useMotionValue(0)
    const y = useMotionValue(0)

    React.useEffect(() => {
        const handleMouseMove = (event: MouseEvent) => {
            const { clientX, clientY } = event
            const height = window.innerHeight
            const width = window.innerWidth

            const moveX = (clientX - width / 2) * intensity
            const moveY = (clientY - height / 2) * intensity

            x.set(moveX)
            y.set(moveY)
        }

        window.addEventListener("mousemove", handleMouseMove)

        return () => {
            window.removeEventListener("mousemove", handleMouseMove)
        }
    }, [intensity, x, y])

    return (
        <motion.div
            style={{
                width: "100%",
                height: "100%",
                x: x,
                y: y,
            }}
        >
            {children}
        </motion.div>
    )
}

ParallaxMouseMovement.defaultProps = {
    intensity: 0.05,
}

addPropertyControls(ParallaxMouseMovement, {
    children: {
        type: ControlType.ComponentInstance,
        title: "Content",
    },
    intensity: {
        type: ControlType.Number,
        title: "Intensity",
        min: 0,
        max: 1,
        step: 0.01,
    },
})

