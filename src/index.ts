/**
 * ─────────────────────────────────────────────────────────────
 * SpeedUI — public surface
 *
 * This file is the contract. Everything exported here is what
 * consumers import. Nothing internal leaks.
 *
 * The import surface IS the architecture:
 *   import { Login } from "speedui"
 *   import "speedui/styles.css"
 *
 * Export rules (enforced by convention, checked in review):
 *   1. Components + their prop types only.
 *   2. No internal utilities (cn, hooks, tokens objects).
 *   3. No sub-tier paths — every export is a top-level symbol.
 *
 * Tier order (for readability, not dependency):
 *   core → primitives → components → sections → pages
 * ─────────────────────────────────────────────────────────────
 */

/** Package version, kept in sync with package.json by the build. */
export const VERSION = "0.1.0";

/* ─── core ──────────────────────────────────────────────────── */
export {
  ThemeProvider,
  useTheme,
  lightTokens,
  darkTokens,
  tokenToCssVar,
  tokensToStyle,
} from "./core/theme";
export type {
  ThemeProviderProps,
  ThemeContextValue,
} from "./core/theme";
export { cn } from "./core/utils/cn";
export type {
  Theme,
  ThemeTokens,
  RenderLink,
  LinkProps as AnchorProps,
} from "./core/utils/types";

/* ─── primitives ────────────────────────────────────────────── */
export { useForm } from "./primitives";
export type {
  UseFormOptions,
  UseFormReturn,
  FormValues,
  FormErrors,
  FormTouched,
  FieldValue,
  SubmitStatus,
} from "./primitives";

/* ─── components ────────────────────────────────────────────── */
export {
  Button,
  Input,
  Checkbox,
  Card,
  Alert,
  Spinner,
  Link,
  Badge,
  Avatar,
  Tooltip,
  Select,
  Tabs,
  TabsList,
  TabsTrigger,
  TabsContent,
  Table,
    Dropdown,
  DropdownTrigger,
  DropdownContent,
  DropdownItem,
  Modal,
} from "./components";
export type {
  ButtonProps,
  ButtonVariant,
  ButtonSize,
  InputProps,
  InputSize,
  CheckboxProps,
  CardProps,
  AlertProps,
  AlertVariant,
  SpinnerProps,
  SpinnerSize,
  LinkProps,
    BadgeProps,
  BadgeVariant,
  BadgeSize,
  AvatarProps,
  AvatarSize,
  AvatarStatus,
  TooltipProps,
  TooltipSide,
  SelectProps,
  SelectSize,
  SelectOption,
  TabsProps,
  TabsListProps,
  TabsTriggerProps,
  TabsContentProps,
  TableProps,
  TableColumn,
    DropdownProps,
  DropdownTriggerProps,
  DropdownContentProps,
  DropdownItemProps,
  ModalProps,
} from "./components";




/* ─── sections ──────────────────────────────────────────────── */
export { AuthCard } from "./sections";
export type { AuthCardProps } from "./sections";

/* ─── pages ─────────────────────────────────────────────────── */
export { Login, LOGIN_DEFAULTS } from "./pages";
export type { LoginProps, LoginCredentials } from "./pages";

export { Signup, SIGNUP_DEFAULTS } from "./pages";
export type { SignupProps, SignupCredentials } from "./pages";

export { PasswordReset, PASSWORD_RESET_DEFAULTS } from "./pages";
export type {
  PasswordResetProps,
  PasswordResetRequest,
  PasswordResetConfirm,
} from "./pages";


export { Dashboard, DASHBOARD_DEFAULTS } from "./pages";
export type {
  DashboardProps,
  DashboardNavItem,
  DashboardStat,
  DashboardActivity,
} from "./pages";