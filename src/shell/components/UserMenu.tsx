'use client'

import { LogOut } from 'lucide-react'

export interface UserInfo {
  name: string
  email?: string
  avatarUrl?: string
}

interface UserMenuProps {
  user: UserInfo
  collapsed?: boolean
  onLogout?: () => void
}

function getInitials(name: string): string {
  return name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .toUpperCase()
    .slice(0, 2)
}

export function UserMenu({ user, collapsed, onLogout }: UserMenuProps) {
  return (
    <div className="p-2">
      <div
        className={`
          flex items-center gap-3 rounded-lg p-2
          ${collapsed ? 'justify-center' : ''}
        `}
      >
        {/* Avatar */}
        {user.avatarUrl ? (
          <img
            src={user.avatarUrl}
            alt={user.name}
            className="h-8 w-8 rounded-full object-cover"
          />
        ) : (
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-indigo-100 text-sm font-medium text-indigo-700 dark:bg-indigo-900 dark:text-indigo-300">
            {getInitials(user.name)}
          </div>
        )}

        {/* User info */}
        {!collapsed && (
          <div className="flex-1 min-w-0">
            <p className="truncate text-sm font-medium text-slate-900 dark:text-slate-100">
              {user.name}
            </p>
            {user.email && (
              <p className="truncate text-xs text-slate-500 dark:text-slate-400">
                {user.email}
              </p>
            )}
          </div>
        )}

        {/* Logout button */}
        {!collapsed && onLogout && (
          <button
            onClick={onLogout}
            className="flex-shrink-0 rounded-md p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-700 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-300"
            title="Log out"
          >
            <LogOut className="h-4 w-4" />
          </button>
        )}
      </div>

      {/* Collapsed logout */}
      {collapsed && onLogout && (
        <button
          onClick={onLogout}
          className="mt-2 flex w-full items-center justify-center rounded-md p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-700 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-300"
          title="Log out"
        >
          <LogOut className="h-4 w-4" />
        </button>
      )}
    </div>
  )
}
