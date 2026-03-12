var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });
import { Slot } from "@radix-ui/react-slot";
import { ChevronRight, MoreHorizontal } from "lucide-react";
import { cn } from "./utils";
function Breadcrumb({ ...props }) {
  return <nav aria-label="breadcrumb" data-slot="breadcrumb" {...props} />;
}
__name(Breadcrumb, "Breadcrumb");
function BreadcrumbList({ className, ...props }) {
  return <ol
    data-slot="breadcrumb-list"
    className={cn(
      "text-muted-foreground flex flex-wrap items-center gap-1.5 text-sm break-words sm:gap-2.5",
      className
    )}
    {...props}
  />;
}
__name(BreadcrumbList, "BreadcrumbList");
function BreadcrumbItem({ className, ...props }) {
  return <li
    data-slot="breadcrumb-item"
    className={cn("inline-flex items-center gap-1.5", className)}
    {...props}
  />;
}
__name(BreadcrumbItem, "BreadcrumbItem");
function BreadcrumbLink({
  asChild,
  className,
  ...props
}) {
  const Comp = asChild ? Slot : "a";
  return <Comp
    data-slot="breadcrumb-link"
    className={cn("hover:text-foreground transition-colors", className)}
    {...props}
  />;
}
__name(BreadcrumbLink, "BreadcrumbLink");
function BreadcrumbPage({ className, ...props }) {
  return <span
    data-slot="breadcrumb-page"
    role="link"
    aria-disabled="true"
    aria-current="page"
    className={cn("text-foreground font-normal", className)}
    {...props}
  />;
}
__name(BreadcrumbPage, "BreadcrumbPage");
function BreadcrumbSeparator({
  children,
  className,
  ...props
}) {
  return <li
    data-slot="breadcrumb-separator"
    role="presentation"
    aria-hidden="true"
    className={cn("[&>svg]:size-3.5", className)}
    {...props}
  >
      {children ?? <ChevronRight />}
    </li>;
}
__name(BreadcrumbSeparator, "BreadcrumbSeparator");
function BreadcrumbEllipsis({
  className,
  ...props
}) {
  return <span
    data-slot="breadcrumb-ellipsis"
    role="presentation"
    aria-hidden="true"
    className={cn("flex size-9 items-center justify-center", className)}
    {...props}
  >
      <MoreHorizontal className="size-4" />
      <span className="sr-only">More</span>
    </span>;
}
__name(BreadcrumbEllipsis, "BreadcrumbEllipsis");
export {
  Breadcrumb,
  BreadcrumbEllipsis,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator
};
