
import { useEffect, useState, useRef } from 'react'

import { Canvas } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'

import { HOME_SECTIONS } from './home.sections'
import { HOME_COPY } from './home.copy'

import HomeScene from './scene/HomeScene'
import HUDFrame from './hud/HUDFrame'
import HomeLoadingScreen from './loading/HomeLoadingScreen'

import HomePageChrome from './ui/HomePageChrome'
import AboutButtons from './ui/AboutButtons'
import SectionLinkButton from './ui/SectionLinkButton'

import useHomeScroll from './scroll/useHomeScroll'
import useActiveSection from './scroll/useActiveSection'
import { clamp } from './scroll/mapProgress'

import './hud/HUDFrame.css'
import './home.css'


/* =========================================
   01 — HOMEPAGE ENTRY AND LOADING
   ========================================= */

export default function HomePage() {
    const [isLoading, setIsLoading] = useState(() => {
        const params = new URLSearchParams(window.location.search)
        const forceBoot = params.get('boot') === '1'

        return forceBoot ||
            sessionStorage.getItem('homeBootSeen') !== 'true'
    })

    function handleLoadingComplete() {
        sessionStorage.setItem('homeBootSeen', 'true')
        setIsLoading(false)
    }

    if (isLoading) {
        return (
            <HomeLoadingScreen
                onComplete={handleLoadingComplete}
            />
        )
    }

    return <HomePageContent />
}


/* =========================================
   02 — HOMEPAGE CONTROLLER
   ========================================= */

function HomePageContent() {
    const { p } = useHomeScroll()

    const { activeId, tLocal } = useActiveSection(
        p,
        HOME_SECTIONS
    )

    const titleAnchorRef = useRef(null)

    return (
        <>
            <HomeCanvas
                p={p}
                activeId={activeId}
                tLocal={tLocal}
                titleAnchorRef={titleAnchorRef}
            />

            <div
                className="HomePageGrid"
                data-active-section={activeId}
            >
                <div className="HomePageMainSpace">
                    <main
                        id="page-home"
                        className="uiLayer HomePageSections"
                        aria-label="Home page sections"
                    >
                        {HOME_SECTIONS.map(section => {
                            if (section.id === 'intro') {
                                return (
                                    <IntroSection
                                        key={section.id}
                                        section={section}
                                        titleAnchorRef={titleAnchorRef}
                                    />
                                )
                            }

                            if (section.id === 'about') {
                                return (
                                    <AboutSection
                                        key={section.id}
                                        section={section}
                                        isActive={activeId === section.id}
                                    />
                                )
                            }

                            return (
                                <ContentSection
                                    key={section.id}
                                    section={section}
                                    isActive={activeId === section.id}
                                />
                            )
                        })}
                    </main>
                </div>

                <HomePageChrome
                    activeId={activeId}
                    tLocal={tLocal}
                />
            </div>
        </>
    )
}


/* =========================================
   03 — WEBGL BACKGROUND
   ========================================= */

function HomeCanvas({
    p,
    activeId,
    tLocal,
    titleAnchorRef,
}) {
    return (
        <div id="webgl" aria-hidden="true">
            <Canvas
                dpr={[1, 2]}
                gl={{ antialias: true, alpha: true }}
                camera={{ position: [0, 0, 6], fov: 45 }}
            >
                <OrbitControls
                    makeDefault
                    enabled={false}
                />

                <HomeScene
                    p={p}
                    activeId={activeId}
                    tLocal={tLocal}
                    titleAnchorRef={titleAnchorRef}
                />
            </Canvas>
        </div>
    )
}


/* =========================================
   04 — INTRO SECTION
   ========================================= */

function IntroSection({
    section,
    titleAnchorRef,
}) {
    return (
        <section
            id={section.id}
            aria-label={section.label}
            className="homeSection introSection"
        >
            <div className="introPanel">
                <div
                    ref={titleAnchorRef}
                    className="titleAnchor"
                    aria-hidden="true"
                />
            </div>
        </section>
    )
}


/* =========================================
   05 — ABOUT SECTION
   ========================================= */

function AboutSection({ section, isActive }) {
    const { title, panels } = HOME_COPY.about
    const [index, setIndex] = useState(0)

    useEffect(() => {
        if (!isActive) {
            setIndex(0)
        }
    }, [isActive])

    function changePanel(direction) {
        setIndex(current =>
            clamp(current + direction, 0, panels.length - 1)
        )
    }

    return (
        <section
            id={section.id}
            aria-label={section.label}
            className="homeSection framedSection aboutSection"
        >
            <div className="sectionPanelShell aboutPanel">
                <div className="sectionContentStack aboutContentStack">

                    <header className="sectionHeading">
                        <h2 className="aboutTitle">
                            {title}
                        </h2>
                    </header>

                    <div className="aboutFrameTarget sectionFrameTarget">
                        <HUDFrame
                            activeSection="about"
                            className={`sectionFrame aboutFrame ${
                                isActive ? 'isActive' : ''
                            }`}
                        />

                        <div className="aboutText">
                            <p className="aboutBody">
                                {panels[index]?.body}
                            </p>
                        </div>
                    </div>

                </div>
                <div className="aboutControls">
                    <AboutButtons
                        index={index}
                        total={panels.length}
                        onBack={() => changePanel(-1)}
                        onNext={() => changePanel(1)}
                    />
                </div>
            </div>
        </section>
    )
}


/* =========================================
   06 — SHARED CONTENT SECTIONS
   ========================================= */

function ContentSection({ section, isActive }) {
    const { id, label, hasCTA, route, ctaLabel } = section
    const copy = HOME_COPY[id]

    if (!copy) return null

    return (
        <section
            id={id}
            aria-label={label}
            className={`homeSection framedSection ${id}Section`}
        >
            <div className={`${id}Panel sectionPanelShell`}>
                <div className="sectionContentStack">

                    <header className="sectionHeading">
                        <h2 className="sectionTitle">
                            {copy.title}
                        </h2>
                    </header>

                    <div className={`${id}FrameTarget sectionFrameTarget`}>
                        <HUDFrame
                            activeSection={id}
                            className={`sectionFrame ${id}Frame ${
                                isActive ? 'isActive' : ''
                            }`}
                        />

                        <div className={`${id}Text sectionText`}>
                            <div className="sectionBodyWrap">
                                <p className="sectionBody">
                                    {copy.body}
                                </p>
                            </div>
                        </div>
                    </div>

                </div>

                {hasCTA && route && (
                    <div className={`${id}Actions LinkToSubPage`}>
                        <SectionLinkButton
                            to={route}
                            label={ctaLabel}
                            variant={id}
                        />
                    </div>
                )}
            </div>
        </section>
    )
}
