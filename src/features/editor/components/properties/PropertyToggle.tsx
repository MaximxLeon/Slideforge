interface PropertyToggleProps {
  label: string
  checked: boolean
  onChange: (checked: boolean) => void
}

export function PropertyToggle({
  label,
  checked,
  onChange
}: PropertyToggleProps) {
  return (
    <label className="flex cursor-pointer items-center justify-between py-2">
      <span className="text-sm">{label}</span>

      <input
        type="checkbox"
        checked={checked}
        onChange={event => onChange(event.target.checked)}
        className="h-4 w-4 accent-brand"
      />
    </label>
  )
}
