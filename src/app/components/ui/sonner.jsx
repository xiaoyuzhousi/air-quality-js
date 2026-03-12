"use client";
var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });
import { useTheme } from "next-themes";
import { Toaster as Sonner } from "sonner";
const Toaster = /* @__PURE__ */ __name(({ ...props }) => {
  const { theme = "system" } = useTheme();
  return <Sonner
    theme={theme}
    className="toaster group"
    style={{
      "--normal-bg": "var(--popover)",
      "--normal-text": "var(--popover-foreground)",
      "--normal-border": "var(--border)"
    }}
    {...props}
  />;
}, "Toaster");
export {
  Toaster
};
