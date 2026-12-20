import type { ReactNode } from "react";
import type { Theme } from "../../core/utils/types";

export interface AuthCardProps {
  /** Card title (rendered as an h1 inside the card). */
  title?: ReactNode;
  /** Subtitle under the title. */
  subtitle?: ReactNode;
  /** Logo area above the title. Accepts a URL (string) or a ReactNode. */
  logo?: ReactNode | string;
  /** Footer content below the form (e.g. "Don't have an account? Sign up"). */
  footer?: ReactNode;
  /** Actions rendered below the form, above the footer. */
  actions?: ReactNode;
  /** Custom header replaces title/subtitle/logo entirely. */
  header?: ReactNode;
  /** Main content — typically a form. */
  children?: ReactNode;
  /** Per-instance theme override. */
  theme?: Theme;
  /** Root escape-hatch className. */
  className?: string;
  /**
   * Override the section title's semantic level. Default: 1 (h1).
   * Pages that compose AuthCard into a larger layout should keep it 1.
   */
  titleLevel?: 1 | 2 | 3;
}