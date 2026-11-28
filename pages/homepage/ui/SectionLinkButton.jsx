
export default function SectionLinkButton({
    to,
    label = 'Enter',
    variant = 'spec',
    kind = 'primary',
    icon = '→',
}) {
    if (!to) return null

    const isExternal = /^https?:\/\//i.test(to)

    return (
        <a
            className="sectionLinkButton"
            data-variant={variant}
            data-kind={kind}
            href={to}
            target={isExternal ? '_blank' : undefined}
            rel={isExternal ? 'noopener noreferrer' : undefined}
        >
            <span className="slbLabel">
                {label}
            </span>

            <span
                className="slbIcon"
                aria-hidden="true"
            >
                {icon}
            </span>
        </a>
    )
}
