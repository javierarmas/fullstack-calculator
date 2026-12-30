type DisplayProps = {
  value: string
  expression?: string
  isLoading?: boolean
  error?: string
}

export default function Display({ value, expression, isLoading, error }: DisplayProps) {
  const size = value.length > 13 ? 'small' : value.length > 8 ? 'medium' : 'large'

  return (
    <div className="display">
      <span className="display-expression">{expression}</span>
      <output
        className="display-value"
        data-size={size}
        aria-label="Calculator display"
        aria-atomic="true"
      >
        {value}
      </output>
      {isLoading && (
        <span className="display-status" role="status">Calculating…</span>
      )}
      {error && (
        <span className="display-error" role="alert">{error}</span>
      )}
    </div>
  )
}
