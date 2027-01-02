interface PropertyColorFieldProps {
  label: string
  value: string
  onChange: (value: string) => void
}

export function PropertyColorField({
  label,
  value,
  onChange
}: PropertyColorFieldProps) {
  return (
    <label className="flex items-center justify-between gap-3">
      <span className="text-xs text-muted">{label}</span>

      <div className="flex items-center gap-2">
        <span className="text-xs text-muted">{value.toUpperCase()}</span>

        <input
          type="color"
          value={/^#[0-9a-f]{6}$/i.test(value) ? value : '#000000'}
          onChange={event => onChange(event.target.value)}
          className="h-8 w-10 cursor-pointer rounded border border-border bg-surface p-1"
        />
      </div>
    </label>
  )
}
