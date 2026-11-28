
import { useEffect, useState } from 'react'
import { clamp01 } from './mapProgress'

export default function useHomeScroll() {
    const [p, setP] = useState(0)

    useEffect(() => {
        const scroller = document.getElementById('page-home')
        if (!scroller) return

        let frameId = null

        function update() {
            frameId = null

            const maxScroll = Math.max(
                1,
                scroller.scrollHeight - scroller.clientHeight
            )

            setP(clamp01(scroller.scrollTop / maxScroll))
        }

        function scheduleUpdate() {
            if (frameId === null) {
                frameId = requestAnimationFrame(update)
            }
        }

        update()

        scroller.addEventListener('scroll', scheduleUpdate, {
            passive: true,
        })

        window.addEventListener('resize', scheduleUpdate)

        return () => {
            if (frameId !== null) {
                cancelAnimationFrame(frameId)
            }

            scroller.removeEventListener('scroll', scheduleUpdate)
            window.removeEventListener('resize', scheduleUpdate)
        }
    }, [])

    return { p }
}
