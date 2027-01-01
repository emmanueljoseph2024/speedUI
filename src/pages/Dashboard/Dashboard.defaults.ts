/**
 * Default content for Dashboard — realistic sample data so the
 * zero-prop <Dashboard /> looks alive, not empty.
 *
 * All strings/values here are overridable via props.
 */

export interface DashboardNavItem {
  /** Stable key — used as the React key and comparison target. */
  id: string;
  /** Display label. */
  label: string;
  /** Optional href — renders as <a> if present, plain div otherwise. */
  href?: string;
  /** Optional icon (a ReactNode in the component file). */
  icon?: unknown;
}

export interface DashboardStat {
  /** Stable key. */
  id: string;
  /** Short label shown above the value (e.g. "Total users"). */
  label: string;
  /** Big value shown below the label (e.g. "12,480"). */
  value: string;
  /** Optional delta (e.g. "+12.4%") with a positive/negative indicator. */
  delta?: string;
  /** Whether the delta is positive (green) or negative (red). */
  deltaDirection?: "up" | "down";
}

export interface DashboardActivity {
  /** Stable key. */
  id: string;
  /** Short description (e.g. "Jane Doe signed up"). */
  description: string;
  /** When it happened (e.g. "2 minutes ago"). */
  timestamp: string;
}

export const DASHBOARD_DEFAULTS = {
  title: "Dashboard",
  subtitle: "Welcome back — here's what's happening today.",
  userName: "Jane Doe",
  userInitials: "JD",

  /** Default sidebar nav items. */
  navItems: [
    { id: "overview", label: "Overview" },
    { id: "projects", label: "Projects" },
    { id: "analytics", label: "Analytics" },
    { id: "settings", label: "Settings" },
  ] as DashboardNavItem[],

  /** Default stat cards. */
  stats: [
    { id: "users", label: "Total users", value: "12,480", delta: "+12.4%", deltaDirection: "up" },
    { id: "revenue", label: "Revenue", value: "$48,290", delta: "+8.1%", deltaDirection: "up" },
    { id: "orders", label: "Orders", value: "1,842", delta: "-2.3%", deltaDirection: "down" },
    { id: "growth", label: "Growth", value: "24.6%", delta: "+4.2%", deltaDirection: "up" },
  ] as DashboardStat[],

  /** Default recent-activity feed. */
  activity: [
    { id: "a1", description: "Jane Doe created a new project", timestamp: "2 minutes ago" },
    { id: "a2", description: "Payment received from Acme Corp", timestamp: "1 hour ago" },
    { id: "a3", description: "New user signed up: john@example.com", timestamp: "3 hours ago" },
    { id: "a4", description: "Server deployment succeeded", timestamp: "Yesterday" },
  ] as DashboardActivity[],

  /** Section headings. */
  statsSectionTitle: "Overview",
  activitySectionTitle: "Recent activity",
} as const;