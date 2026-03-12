"use client";
var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });
import * as AvatarPrimitive from "@radix-ui/react-avatar";
import { cn } from "./utils";
function Avatar({
  className,
  ...props
}) {
  return <AvatarPrimitive.Root
    data-slot="avatar"
    className={cn(
      "relative flex size-10 shrink-0 overflow-hidden rounded-full",
      className
    )}
    {...props}
  />;
}
__name(Avatar, "Avatar");
function AvatarImage({
  className,
  ...props
}) {
  return <AvatarPrimitive.Image
    data-slot="avatar-image"
    className={cn("aspect-square size-full", className)}
    {...props}
  />;
}
__name(AvatarImage, "AvatarImage");
function AvatarFallback({
  className,
  ...props
}) {
  return <AvatarPrimitive.Fallback
    data-slot="avatar-fallback"
    className={cn(
      "bg-muted flex size-full items-center justify-center rounded-full",
      className
    )}
    {...props}
  />;
}
__name(AvatarFallback, "AvatarFallback");
export {
  Avatar,
  AvatarFallback,
  AvatarImage
};
