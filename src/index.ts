/**
 * outdated-ui — a React UI library deliberately stuck in 2008–2012.
 * 1px borders, subtle gradients, dense tables, a 960px column.
 *
 * Every component is a plain Server Component: no hooks, no effects,
 * no directives. Pass event handlers only from Client Components.
 *
 * Import the stylesheet once, era-style:
 *
 * ```ts
 * import "outdated-ui/styles.css";
 * ```
 */

export { Container, Main, SrOnly, Columns, Column, SidebarLayout, Rule } from "./components/layout";
export {
  Text,
  Heading,
  Title,
  Label,
  Figure,
  Meta,
  Mono,
  Muted,
  Sep,
} from "./components/typography";
export type { TextSize, TextProps } from "./components/typography";
export { Chrome, ChromeTop, Brand, UserNav } from "./components/Chrome";
export { Tabs, Tab } from "./components/Tabs";
export { PageHead } from "./components/PageHead";
export { Breadcrumb } from "./components/Breadcrumb";
export { Notice, NoticeOk, NoticeDown } from "./components/Notice";
export { Alert } from "./components/Alert";
export { Panel, PanelHead, PanelFoot } from "./components/Panel";
export { Button } from "./components/Button";
export {
  TableWrap,
  Table,
  THead,
  TBody,
  TFoot,
  Tr,
  Th,
  ThSort,
  Td,
  NameLink,
  DangerLink,
} from "./components/Table";
export { Badge } from "./components/Badge";
export type { BadgeTone } from "./components/Badge";
export { Tag } from "./components/Tag";
export { Avatar } from "./components/Avatar";
export { StatStrip, Stat } from "./components/StatStrip";
export { BarChart, ChartLegend } from "./components/BarChart";
export type { BarChartBar, BarChartRegion, BarState } from "./components/BarChart";
export { Toolbar, SearchInput } from "./components/Toolbar";
export { Pagination } from "./components/Pagination";
export { ProgressBar } from "./components/ProgressBar";
export { DataList, DataListRow } from "./components/DataList";
export { List, ListItem } from "./components/List";
export { EmptyState } from "./components/EmptyState";
export { Steps, Step } from "./components/Steps";
export { CodeBlock } from "./components/CodeBlock";
export {
  Form,
  Field,
  FieldRow,
  CheckboxField,
  RadioField,
  TextInput,
  TextArea,
  Select,
  FormActions,
} from "./components/Form";
export { LoginCard } from "./components/LoginCard";
export { Media } from "./components/Media";
export { Quote } from "./components/Quote";
export { Image } from "./components/Image";
export { Promo } from "./components/Promo";
export { Rating } from "./components/Rating";
export { AdSlot } from "./components/AdSlot";
export { Marquee, NewsTicker } from "./components/Marquee";
export { Blink } from "./components/Blink";
export { VisitorCounter } from "./components/VisitorCounter";
export { SparkleCursor } from "./components/SparkleCursor";
export { Bgsound } from "./components/Bgsound";
export { WebBadge } from "./components/WebBadge";
export { NoRightClick } from "./components/NoRightClick";
export { WelcomePopup } from "./components/WelcomePopup";
export { StatusScript } from "./components/StatusScript";
export {
  AppFrame,
  AppFrameBanner,
  AppFrameBody,
  AppFrameMenu,
  AppFrameMain,
  MenuLink,
  StatusBar,
} from "./components/AppFrame";
export { AppFooter } from "./components/AppFooter";
