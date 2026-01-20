'use client'

import { AppShell } from './components/AppShell'
import type { NavigationItem } from './components/MainNav'

export default function ShellPreview() {
  const navigationItems: NavigationItem[] = [
    { label: 'Dashboard', href: '/dashboard', icon: 'dashboard', isActive: true },
    { label: 'Applications', href: '/applications', icon: 'applications' },
    { label: 'Tenants', href: '/tenants', icon: 'tenants' },
    { label: 'Access Control', href: '/access-control', icon: 'access' },
    { label: 'Users', href: '/users', icon: 'users' },
    { label: '', href: '', isDivider: true },
    { label: 'Settings', href: '/settings', icon: 'settings' },
    { label: 'Help', href: '/help', icon: 'help' },
  ]

  const user = {
    name: 'Alex Morgan',
    email: 'alex.morgan@company.com',
    avatarUrl: undefined,
  }

  return (
    <AppShell
      navigationItems={navigationItems}
      user={user}
      onNavigate={(href) => console.log('Navigate to:', href)}
      onLogout={() => console.log('Logout')}
    >
      <div className="p-8">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100 mb-4">
          Dashboard
        </h1>
        <p className="text-slate-600 dark:text-slate-400 mb-6">
          Welcome to Tech Dev Platform. This is where your section content will render.
        </p>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { label: 'Applications', value: '12' },
            { label: 'Tenants', value: '8' },
            { label: 'Users', value: '156' },
            { label: 'Access Grants', value: '342' },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-lg border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-950"
            >
              <p className="text-sm text-slate-500 dark:text-slate-400">
                {stat.label}
              </p>
              <p className="text-2xl font-semibold text-slate-900 dark:text-slate-100">
                {stat.value}
              </p>
            </div>
          ))}
        </div>
      </div>
    </AppShell>
  )
}
