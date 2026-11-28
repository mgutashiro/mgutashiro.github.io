
import { clamp01, range } from './mapProgress'

export default function useActiveSection(p, sections = []) {
    const progress = clamp01(p)

    const active = sections.find(({ t: [start, end] }, index) => {
        const isLast = index === sections.length - 1

        return progress >= start &&
            (progress < end || (isLast && progress === end))
    })

    if (!active) {
        return {
            activeId: sections[0]?.id ?? 'intro',
            tLocal: 0,
            active: sections[0] ?? null,
        }
    }

    return {
        activeId: active.id,
        tLocal: range(progress, ...active.t, null),
        active,
    }
}
