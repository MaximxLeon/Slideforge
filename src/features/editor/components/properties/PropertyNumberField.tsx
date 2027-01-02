interface PropertyNumberFieldProps {
  label: string
  value: number
  onChange: (value: number) => void
  min?: number
  max?: number
  step?: number
}

export function PropertyNumberField({
  label,
  value,
  onChange,
  min,
  max,
  step = 1
}: PropertyNumberFieldProps) {
  return (
    <label className="block min-w-0">
      <span className="mb-1.5 block text-xs text-muted">{label}</span>

      <input
        type="number"
        value={Number.isFinite(value) ? value : 0}
        min={min}
        max={max}
        step={step}
        onChange={event => onChange(Number(event.target.value))}
        className="h-9 w-full rounded-md border border-border bg-surface px-2 text-sm outline-none focus:border-brand"
      />
    </label>
  )
}
