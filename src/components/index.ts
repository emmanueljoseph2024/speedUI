/**
 * Barrel export for the components tier.
 * Consumers import from the package root — this barrel exists so
 * the root src/index.ts can do `export * from "./components"`.
 */

export { Button } from "./Button";
export type { ButtonProps, ButtonVariant, ButtonSize } from "./Button";

export { Input } from "./Input";
export type { InputProps, InputSize } from "./Input";

export { Checkbox } from "./Checkbox";
export type { CheckboxProps } from "./Checkbox";

export { Card } from "./Card";
export type { CardProps } from "./Card";

export { Alert } from "./Alert";
export type { AlertProps, AlertVariant } from "./Alert";

export { Spinner } from "./Spinner";
export type { SpinnerProps, SpinnerSize } from "./Spinner";

export { Link } from "./Link";
export type { LinkProps } from "./Link";

export { Badge } from "./Badge";
export type { BadgeProps, BadgeVariant, BadgeSize } from "./Badge";

export { Avatar } from "./Avatar";
export type { AvatarProps, AvatarSize, AvatarStatus } from "./Avatar";

export { Tooltip } from "./Tooltip";
export type { TooltipProps, TooltipSide } from "./Tooltip";

export { Select } from "./Select";
export type { SelectProps, SelectSize, SelectOption } from "./Select";


export { Tabs, TabsList, TabsTrigger, TabsContent } from "./Tabs";
export type {
  TabsProps,
  TabsListProps,
  TabsTriggerProps,
  TabsContentProps,
} from "./Tabs";

export { Table } from "./Table";
export type { TableProps, TableColumn } from "./Table";

export {
  Dropdown,
  DropdownTrigger,
  DropdownContent,
  DropdownItem,
} from "./Dropdown";
export type {
  DropdownProps,
  DropdownTriggerProps,
  DropdownContentProps,
  DropdownItemProps,
} from "./Dropdown";

export { Modal } from "./Modal";
export type { ModalProps } from "./Modal";