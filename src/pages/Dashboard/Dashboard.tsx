/**
 * Dashboard — the first non-auth page.
 *
 * Layout:
 *   ┌─────────┬──────────────────────────────────┐
 *   │         │  Top bar (title + actions)       │
 *   │ Sidebar ├──────────────────────────────────┤
 *   │         │  Stats grid                      │
 *   │         │  Recent activity                 │
 *   │         │  children                        │
 *   └─────────┴──────────────────────────────────┘
 *
 * With no props: renders a complete dashboard with realistic
 * default content (nav, 4 stat cards, 4 activity items).
 * Every string and number is overridable via props.
 */

import type { ReactNode } from "react";
import { Card } from "../../components/Card";
import { Link } from "../../components/Link";
import { cn } from "../../core/utils/cn";
import {
  DASHBOARD_DEFAULTS,
  type DashboardStat,
  type DashboardActivity,
} from "./Dashboard.defaults";
import type { DashboardProps } from "./Dashboard.types";

/** Small chevron icon for delta indicators. */
function DeltaIcon({ direction }: { direction: "up" | "down" }): ReactNode {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="currentColor"
      className={cn("size-3", direction === "down" && "rotate-180")}
      aria-hidden="true"
    >
      <path
        fillRule="evenodd"
        d="M10 3a.75.75 0 0 1 .75.75v10.638l3.96-4.158a.75.75 0 1 1 1.08 1.04l-5.25 5.5a.75.75 0 0 1-1.08 0l-5.25-5.5a.75.75 0 1 1 1.08-1.04l3.96 4.158V3.75A.75.75 0 0 1 10 3Z"
        clipRule="evenodd"
      />
    </svg>
  );
}

export function Dashboard({
  title = DASHBOARD_DEFAULTS.title,
  subtitle = DASHBOARD_DEFAULTS.subtitle,
  theme,
  className,
  navItems = DASHBOARD_DEFAULTS.navItems,
  activeNavId,
  onNavClick,
  stats = DASHBOARD_DEFAULTS.stats,
  activity = DASHBOARD_DEFAULTS.activity,
  userName = DASHBOARD_DEFAULTS.userName,
  userInitials = DASHBOARD_DEFAULTS.userInitials,
  renderLink,
  children,
  topBarActions,
  sidebarFooter,
}: DashboardProps): ReactNode {
  const isDark = theme === "dark";
  const themeClass = isDark ? "speedui-theme-dark" : undefined;

  return (
    <div
      className={cn(
        "min-h-screen w-full bg-surface text-fg flex",
        themeClass,
        className,
      )}
      data-speedui-dashboard=""
    >
      {/* ── Sidebar ──────────────────────────────────────────── */}
      <aside
        className={cn(
          "hidden md:flex md:w-64 md:shrink-0 md:flex-col",
          "border-r border-border bg-bg",
        )}
      >
        {/* Brand */}
        <div className="flex items-center gap-2 border-b border-border px-6 py-4">
          <div className="flex size-8 items-center justify-center rounded-md bg-primary text-primary-fg text-sm font-bold">
            S
          </div>
          <span className="font-semibold text-fg">SpeedUI</span>
        </div>

        {/* Nav */}
        <nav className="flex-1 space-y-1 p-3" aria-label="Dashboard navigation">
          {navItems.map((item) => {
            const active = activeNavId === item.id;
            const baseClasses = cn(
              "flex items-center gap-2 rounded px-3 py-2 text-sm font-medium",
              "transition-colors duration-150 ease-out",
              active
                ? "bg-primary-soft text-primary"
                : "text-muted hover:bg-surface-muted hover:text-fg",
            );

            if (item.href) {
              return (
                <Link
                  key={item.id}
                  href={item.href}
                  renderLink={renderLink}
                  underline={false}
                  className={baseClasses}
                  onClick={() => onNavClick?.(item.id)}
                >
                  {item.label}
                </Link>
              );
            }

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavClick?.(item.id)}
                className={cn(baseClasses, "w-full text-left")}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Footer slot */}
        {sidebarFooter && (
          <div className="border-t border-border p-3">{sidebarFooter}</div>
        )}
      </aside>

      {/* ── Main region ──────────────────────────────────────── */}
      <div className="flex flex-1 flex-col min-w-0">
        {/* Top bar */}
        <header className="flex items-center justify-between border-b border-border bg-bg px-6 py-4">
          <div className="min-w-0">
            <h1 className="truncate text-xl font-semibold text-fg">{title}</h1>
            {subtitle && (
              <p className="truncate text-sm text-muted">{subtitle}</p>
            )}
          </div>
          <div className="flex items-center gap-3">
            {topBarActions}
            {/* User avatar */}
            <div className="flex items-center gap-2">
              <div
                className="flex size-8 items-center justify-center rounded-full bg-primary text-primary-fg text-xs font-semibold"
                aria-label={`Logged in as ${userName}`}
              >
                {userInitials}
              </div>
            </div>
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 space-y-6 p-6">
          {/* Stats */}
          <section aria-label={DASHBOARD_DEFAULTS.statsSectionTitle}>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {stats.map((stat) => (
                <StatCard key={stat.id} stat={stat} />
              ))}
            </div>
          </section>

          {/* Activity */}
          <section aria-label={DASHBOARD_DEFAULTS.activitySectionTitle}>
            <Card>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-base font-semibold text-fg">
                  {DASHBOARD_DEFAULTS.activitySectionTitle}
                </h2>
              </div>
              <ActivityList items={activity} />
            </Card>
          </section>

          {/* Children slot */}
          {children}
        </main>
      </div>
    </div>
  );
}

/** A single stat card. */
function StatCard({ stat }: { stat: DashboardStat }): ReactNode {
  return (
    <Card padding="sm" elevated>
      <div className="space-y-1">
        <p className="text-xs font-medium uppercase tracking-wide text-muted">
          {stat.label}
        </p>
        <p className="text-2xl font-semibold text-fg">{stat.value}</p>
        {stat.delta && stat.deltaDirection && (
          <p
            className={cn(
              "flex items-center gap-1 text-xs font-medium",
              stat.deltaDirection === "up" ? "text-success" : "text-danger",
            )}
          >
            <DeltaIcon direction={stat.deltaDirection} />
            {stat.delta}
          </p>
        )}
      </div>
    </Card>
  );
}

/** The activity feed list. */
function ActivityList({ items }: { items: DashboardActivity[] }): ReactNode {
  return (
    <ul className="divide-y divide-border">
      {items.map((item) => (
        <li key={item.id} className="flex items-center justify-between py-3">
          <p className="text-sm text-fg truncate">{item.description}</p>
          <span className="text-xs text-muted whitespace-nowrap ml-4">
            {item.timestamp}
          </span>
        </li>
      ))}
    </ul>
  );
}