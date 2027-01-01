import type { ReactNode } from "react";
import type { Theme, RenderLink } from "../../core/utils/types";
import type {
  DashboardNavItem,
  DashboardStat,
  DashboardActivity,
} from "./Dashboard.defaults";

export interface DashboardProps {
  /** Page title (top bar + document title). */
  title?: ReactNode;
  /** Subtitle under the title. */
  subtitle?: ReactNode;

  /** Per-instance theme override. */
  theme?: Theme;
  /** Root escape-hatch className. */
  className?: string;

  /** Sidebar nav items. If not passed, uses DASHBOARD_DEFAULTS.navItems. */
  navItems?: DashboardNavItem[];
  /** Which nav item is active. */
  activeNavId?: string;
  /** Called when a nav item is clicked. */
  onNavClick?: (id: string) => void;

  /** Stat cards. If not passed, uses DASHBOARD_DEFAULTS.stats. */
  stats?: DashboardStat[];

  /** Recent-activity feed. If not passed, uses DASHBOARD_DEFAULTS.activity. */
  activity?: DashboardActivity[];

  /** User's display name (shown in the sidebar avatar area). */
  userName?: string;
  /** User's initials (shown in the avatar circle). */
  userInitials?: string;

  /** Router integration hook — passed through to nav links. */
  renderLink?: RenderLink;

  /** Extra content injected in the main content region (after the stats). */
  children?: ReactNode;

  /** Slot for the top-bar's right side (e.g. a "New project" button). */
  topBarActions?: ReactNode;

  /** Slot for the sidebar's footer (e.g. a "Help" link). */
  sidebarFooter?: ReactNode;
}