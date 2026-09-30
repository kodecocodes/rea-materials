type ButtonProps = {
  label: string
  onClick: () => void
  variant?: 'primary' | 'ghost'
}

function Button({
  label,
  onClick,
  variant = 'primary',
}: ButtonProps) {
  return (
    <button
      type="button"
      className={`button ${variant}`}
      onClick={onClick}
    >
      {label}
    </button>
  )
}

export default Button
