"use client";
var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });
import { cn } from "./utils";
function Table({ className, ...props }) {
  return <div
    data-slot="table-container"
    className="relative w-full overflow-x-auto"
  >
      <table
    data-slot="table"
    className={cn("w-full caption-bottom text-sm", className)}
    {...props}
  />
    </div>;
}
__name(Table, "Table");
function TableHeader({ className, ...props }) {
  return <thead
    data-slot="table-header"
    className={cn("[&_tr]:border-b", className)}
    {...props}
  />;
}
__name(TableHeader, "TableHeader");
function TableBody({ className, ...props }) {
  return <tbody
    data-slot="table-body"
    className={cn("[&_tr:last-child]:border-0", className)}
    {...props}
  />;
}
__name(TableBody, "TableBody");
function TableFooter({ className, ...props }) {
  return <tfoot
    data-slot="table-footer"
    className={cn(
      "bg-muted/50 border-t font-medium [&>tr]:last:border-b-0",
      className
    )}
    {...props}
  />;
}
__name(TableFooter, "TableFooter");
function TableRow({ className, ...props }) {
  return <tr
    data-slot="table-row"
    className={cn(
      "hover:bg-muted/50 data-[state=selected]:bg-muted border-b transition-colors",
      className
    )}
    {...props}
  />;
}
__name(TableRow, "TableRow");
function TableHead({ className, ...props }) {
  return <th
    data-slot="table-head"
    className={cn(
      "text-foreground h-10 px-2 text-left align-middle font-medium whitespace-nowrap [&:has([role=checkbox])]:pr-0 [&>[role=checkbox]]:translate-y-[2px]",
      className
    )}
    {...props}
  />;
}
__name(TableHead, "TableHead");
function TableCell({ className, ...props }) {
  return <td
    data-slot="table-cell"
    className={cn(
      "p-2 align-middle whitespace-nowrap [&:has([role=checkbox])]:pr-0 [&>[role=checkbox]]:translate-y-[2px]",
      className
    )}
    {...props}
  />;
}
__name(TableCell, "TableCell");
function TableCaption({
  className,
  ...props
}) {
  return <caption
    data-slot="table-caption"
    className={cn("text-muted-foreground mt-4 text-sm", className)}
    {...props}
  />;
}
__name(TableCaption, "TableCaption");
export {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow
};
