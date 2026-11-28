export function scrollToSection(sectionId) {
    const scroller = document.getElementById('page-home')
    const section = document.getElementById(sectionId)

    if (!scroller || !section || !scroller.contains(section)) {
        return
    }
    const reduceMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
    ).matches

    const top =
        scroller.scrollTop +
        section.getBoundingClientRect().top -
        scroller.getBoundingClientRect().top -
        scroller.clientTop

    scroller.scrollTo({
        top,
        behavior: reduceMotion ? 'instant' : 'smooth',
    })
}