
import HomeSectionNav from './HomeSectionNav'

import linkedinLogo from '/src/assets/SVG/linkedinLogo.svg'
import githubLogo from '/src/assets/SVG/githubLogo.svg'

const SOCIAL_LINKS = [
    {
        id: 'linkedin',
        label: 'LinkedIn',
        href: 'https://www.linkedin.com/in/monica-utashiro-hahn-450748171/',
        icon: linkedinLogo,
    },
    {
        id: 'github',
        label: 'GitHub',
        href: 'https://github.com/mgutashiro',
        icon: githubLogo,
    },
]

export default function HomePageChrome({
    activeId,
    tLocal,
}) {
    return (
        <div className="homePageChrome">

            <HomeSectionNav
                activeId={activeId}
                tLocal={tLocal}
            />

            <nav
                className="aboutSocials"
                aria-label="External links"
            >
                {SOCIAL_LINKS.map(({ id, label, href, icon }) => (
                    <a
                        key={id}
                        className={`aboutSocialLink aboutSocialLink--${id}`}
                        href={href}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={label}
                    >
                        <img src={icon} alt="" />
                    </a>
                ))}
            </nav>

            <div
                className="homePageMGUMark"
                aria-hidden="true"
            >
                <p>© M.G.U</p>
            </div>

        </div>
    )
}
