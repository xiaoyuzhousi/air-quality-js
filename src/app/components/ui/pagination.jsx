var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  MoreHorizontalIcon
} from "lucide-react";
import { cn } from "./utils";
import { buttonVariants } from "./button";
function Pagination({ className, ...props }) {
  return <nav
    role="navigation"
    aria-label="pagination"
    data-slot="pagination"
    className={cn("mx-auto flex w-full justify-center", className)}
    {...props}
  />;
}
__name(Pagination, "Pagination");
function PaginationContent({
  className,
  ...props
}) {
  return <ul
    data-slot="pagination-content"
    className={cn("flex flex-row items-center gap-1", className)}
    {...props}
  />;
}
__name(PaginationContent, "PaginationContent");
function PaginationItem({ ...props }) {
  return <li data-slot="pagination-item" {...props} />;
}
__name(PaginationItem, "PaginationItem");
function PaginationLink({
  className,
  isActive,
  size = "icon",
  ...props
}) {
  return <a
    aria-current={isActive ? "page" : void 0}
    data-slot="pagination-link"
    data-active={isActive}
    className={cn(
      buttonVariants({
        variant: isActive ? "outline" : "ghost",
        size
      }),
      className
    )}
    {...props}
  />;
}
__name(PaginationLink, "PaginationLink");
function PaginationPrevious({
  className,
  ...props
}) {
  return <PaginationLink
    aria-label="Go to previous page"
    size="default"
    className={cn("gap-1 px-2.5 sm:pl-2.5", className)}
    {...props}
  >
      <ChevronLeftIcon />
      <span className="hidden sm:block">Previous</span>
    </PaginationLink>;
}
__name(PaginationPrevious, "PaginationPrevious");
function PaginationNext({
  className,
  ...props
}) {
  return <PaginationLink
    aria-label="Go to next page"
    size="default"
    className={cn("gap-1 px-2.5 sm:pr-2.5", className)}
    {...props}
  >
      <span className="hidden sm:block">Next</span>
      <ChevronRightIcon />
    </PaginationLink>;
}
__name(PaginationNext, "PaginationNext");
function PaginationEllipsis({
  className,
  ...props
}) {
  return <span
    aria-hidden
    data-slot="pagination-ellipsis"
    className={cn("flex size-9 items-center justify-center", className)}
    {...props}
  >
      <MoreHorizontalIcon className="size-4" />
      <span className="sr-only">More pages</span>
    </span>;
}
__name(PaginationEllipsis, "PaginationEllipsis");
export {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious
};
