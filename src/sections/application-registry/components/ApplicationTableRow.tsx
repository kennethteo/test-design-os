'use client'

import { MoreHorizontal, Pencil, Trash2 } from 'lucide-react'
import { useState, useRef, useEffect } from 'react'
import type { Application } from '@/../product/sections/application-registry/types'
import { StatusBadge } from './StatusBadge'

interface ApplicationTableRowProps {
  application: Application
  tenantCount: number
  isSelected?: boolean
  onClick?: () => void
  onEdit?: () => void
  onDelete?: () => void
}

export function ApplicationTableRow({
  application,
  tenantCount,
  isSelected,
  onClick,
  onEdit,
  onDelete,
}: ApplicationTableRowProps) {
  const [menuOpen, setMenuOpen] = useState(false)
  const menuRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setMenuOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  return (
    <tr
      onClick={onClick}
      className={`cursor-pointer transition-colors hover:bg-slate-50 dark:hover:bg-slate-700/50 ${
        isSelected ? 'bg-indigo-50 dark:bg-indigo-900/20' : ''
      }`}
    >
      {/* Application */}
      <td className="px-4 py-3">
        <div className="flex flex-col">
          <span className="font-medium text-slate-900 dark:text-slate-100">
            {application.name}
          </span>
          <span className="text-xs text-slate-500 dark:text-slate-400">
            {new URL(application.url).hostname}
          </span>
        </div>
      </td>

      {/* Status */}
      <td className="px-4 py-3">
        <StatusBadge status={application.status} size="sm" />
      </td>

      {/* Health */}
      <td className="px-4 py-3">
        <div className="flex items-center gap-2">
          <div
            className={`h-2 w-2 rounded-full ${
              application.healthStatus === 'healthy'
                ? 'bg-emerald-500'
                : application.healthStatus === 'degraded'
                ? 'bg-amber-500'
                : 'bg-red-500'
            }`}
          />
          <span className="text-sm capitalize text-slate-700 dark:text-slate-300">
            {application.healthStatus}
          </span>
        </div>
      </td>

      {/* Tenants */}
      <td className="hidden px-4 py-3 md:table-cell">
        <span className="text-sm text-slate-600 dark:text-slate-400">
          {tenantCount}
        </span>
      </td>

      {/* Response Time */}
      <td className="hidden px-4 py-3 lg:table-cell">
        {application.responseTimeMs !== null ? (
          <span
            className={`text-sm ${
              application.responseTimeMs < 200
                ? 'text-emerald-600 dark:text-emerald-400'
                : application.responseTimeMs < 500
                ? 'text-amber-600 dark:text-amber-400'
                : 'text-red-600 dark:text-red-400'
            }`}
          >
            {application.responseTimeMs}ms
          </span>
        ) : (
          <span className="text-sm text-slate-400">—</span>
        )}
      </td>

      {/* Actions */}
      <td className="px-4 py-3 text-right">
        <div className="relative inline-block" ref={menuRef}>
          <button
            onClick={(e) => {
              e.stopPropagation()
              setMenuOpen(!menuOpen)
            }}
            className="rounded-md p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600 dark:hover:bg-slate-700 dark:hover:text-slate-300"
          >
            <MoreHorizontal className="h-5 w-5" />
          </button>

          {menuOpen && (
            <div className="absolute right-0 z-10 mt-1 w-36 rounded-lg border border-slate-200 bg-white py-1 shadow-lg dark:border-slate-700 dark:bg-slate-800">
              <button
                onClick={(e) => {
                  e.stopPropagation()
                  onEdit?.()
                  setMenuOpen(false)
                }}
                className="flex w-full items-center gap-2 px-3 py-2 text-left text-sm text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-700"
              >
                <Pencil className="h-4 w-4" />
                Edit
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation()
                  onDelete?.()
                  setMenuOpen(false)
                }}
                className="flex w-full items-center gap-2 px-3 py-2 text-left text-sm text-red-600 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-900/20"
              >
                <Trash2 className="h-4 w-4" />
                Delete
              </button>
            </div>
          )}
        </div>
      </td>
    </tr>
  )
}
