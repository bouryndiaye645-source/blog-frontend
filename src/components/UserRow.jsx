export default function UserRow({ user, children }) {
  return (
    <li className="flex items-center justify-between gap-3 py-3">
      <div className="min-w-0">
        <p className="truncate font-medium">{user.full_name}</p>
        <p className="truncate text-sm text-slate-500">@{user.username}</p>
      </div>
      {children}
    </li>
  )
}
