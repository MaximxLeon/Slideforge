interface PropertyRangeFieldProps {
  label: string
  value: number
  min?: number
  max?: number
  suffix?: string
  onChange: (value: number) => void
}

export function PropertyRangeField({
  label,
  value,
  min = 0,
  max = 100,
  suffix = '%',
  onChange
}: PropertyRangeFieldProps) {
  return (
    <div>
      <div className="mb-3 flex items-center justify-between">
        <span className="text-xs font-semibold tracking-wide">{label}</span>

        <span className="text-xs text-muted">
          {value}
          {suffix}
        </span>
      </div>

      <input
        type="range"
        min={min}
        max={max}
        value={value}
        onChange={event => onChange(Number(event.target.value))}
        className="w-full accent-brand"
      />
    </div>
  )
}
