var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });
import { cn } from "./utils";
function Skeleton({ className, ...props }) {
  return <div
    data-slot="skeleton"
    className={cn("bg-accent animate-pulse rounded-md", className)}
    {...props}
  />;
}
__name(Skeleton, "Skeleton");
export {
  Skeleton
};
