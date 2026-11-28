
export function clamp(x, min = 0, max = 1) {
    return Math.min(max, Math.max(min, x))
}

export function clamp01(x) {
    return clamp(x, 0, 1)
}

function invLerp(a, b, value) {
    if (![a, b, value].every(Number.isFinite) || a === b) {
        return 0
    }

    return (value - a) / (b - a)
}

function smoothstep01(t) {
    t = clamp01(t)
    return t * t * (3 - 2 * t)
}

export function range(t, a, b, ease = smoothstep01) {
    const progress = clamp01(invLerp(a, b, t))
    return ease ? ease(progress) : progress
}
