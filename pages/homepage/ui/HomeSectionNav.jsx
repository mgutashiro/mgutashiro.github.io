
import { useState } from 'react'

import SkullLogo from '/src/assets/components/logo/SkullLogo'
import { clamp01 } from '../scroll/mapProgress'
import { scrollToSection } from '../scroll/scrollToSection'

import './HomeSectionNav.css'

const NAV_ITEMS = [
    { id: 'about', label: 'About' },
    { id: 'spec', label: 'Spec' },
    { id: 'dft', label: 'DFT' },
    { id: 'philosophy', label: 'Philosophy' },
]

export default function HomeSectionNav({
    activeId,
    tLocal = 0,
}) {
    const [isShaking, setIsShaking] = useState(false)

    const activeIndex = NAV_ITEMS.findIndex(
        ({ id }) => id === activeId
    )

    const isVisible = activeIndex >= 0
    const lastIndex = NAV_ITEMS.length - 1

    const progress = isVisible
        ? clamp01((activeIndex + clamp01(tLocal)) / lastIndex)
        : 0

    return (
        <nav
            className={`home-section-nav ${
                isVisible ? 'is-visible' : ''
            }`}
            style={{
                '--home-nav-progress': `${progress * 100}%`,
            }}
            aria-label="Homepage sections"
            aria-hidden={!isVisible}
        >
            <div className="home-section-nav__track">

                {/* Navigation rail */}
                <span
                    className="home-section-nav__line"
                    aria-hidden="true"
                />

                <span
                    className="home-section-nav__progress"
                    aria-hidden="true"
                />

                {/* Moving skull tracker */}
                <span
                    className="home-section-nav__tracker"
                    onPointerEnter={() => setIsShaking(true)}
                    onPointerLeave={() => setIsShaking(false)}
                    onAnimationEnd={() => setIsShaking(false)}
                    aria-hidden="true"
                >
                    <SkullLogo
                        className="home-section-nav__skull"
                        size="tiny"
                        state={isShaking ? 'shake' : 'idle'}
                    />
                </span>

                {/* Section markers */}
                {NAV_ITEMS.map(({ id, label }, index) => {
                    const isActive = id === activeId

                    return (
                        <button
                            key={id}
                            type="button"
                            className={`home-section-nav__item ${
                                isActive ? 'is-active' : ''
                            }`}
                            style={{
                                '--home-nav-item-position':
                                    `${(index / lastIndex) * 100}%`,
                            }}
                            tabIndex={isVisible ? 0 : -1}
                            aria-current={
                                isActive ? 'location' : undefined
                            }
                            onClick={() => scrollToSection(id)}
                        >
                            <span
                                className="home-section-nav__tick"
                                aria-hidden="true"
                            />

                            <span className="home-section-nav__label">
                                {label}
                            </span>
                        </button>
                    )
                })}
            </div>
        </nav>
    )
}
