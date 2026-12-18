export default function FormField({ label, ...props }) {
  return (
    <label className="block space-y-1">
      <span className="text-sm font-medium">{label}</span>
      <input className="input" {...props} />
    </label>
  )
}
