type ButtonProps = {
  label: string
  onClick: () => void
  variant?: 'primary' | 'ghost'
  pressed?: boolean
}

function Button({
  label,
  onClick,
  variant = 'primary',
  pressed,
}: ButtonProps) {
  return (
    <button
      type="button"
      className={`button ${variant}`}
      onClick={onClick}
      aria-pressed={pressed}
    >
      {label}
    </button>
  )
}

export default Button
