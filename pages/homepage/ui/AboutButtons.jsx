
function AboutNavButton({
    direction,
    disabled,
    onClick,
}) {
    const isBack = direction === 'back'
    const label = isBack ? 'Back' : 'Next'
    const side = isBack ? 'left' : 'right'

    return (
        <button
            type="button"
            className={`aboutNavButton aboutNavButton--${direction}`}
            onClick={onClick}
            disabled={disabled}
            aria-label={`${isBack ? 'Previous' : 'Next'} about panel`}
        >
            <span
                className="aboutNavButton__glow"
                aria-hidden="true"
            />

            <span
                className={`aboutNavButton__label aboutNavButton__label--${side}`}
            >
                {label}
            </span>

            <span
                className="aboutNavButton__circle"
                aria-hidden="true"
            >
                <span
                    className={`aboutNavButton__triangle aboutNavButton__triangle--${side}`}
                />
            </span>
        </button>
    )
}

export default function AboutButtons({
    index,
    total,
    onBack,
    onNext,
}) {
    return (
        <div className="aboutButtons">
            <AboutNavButton
                direction="back"
                disabled={index <= 0}
                onClick={onBack}
            />

            <AboutNavButton
                direction="next"
                disabled={index >= total - 1}
                onClick={onNext}
            />
        </div>
    )
}
