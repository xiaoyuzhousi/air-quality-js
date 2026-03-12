"use client";
var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });
import * as CollapsiblePrimitive from "@radix-ui/react-collapsible";
function Collapsible({
  ...props
}) {
  return <CollapsiblePrimitive.Root data-slot="collapsible" {...props} />;
}
__name(Collapsible, "Collapsible");
function CollapsibleTrigger({
  ...props
}) {
  return <CollapsiblePrimitive.CollapsibleTrigger
    data-slot="collapsible-trigger"
    {...props}
  />;
}
__name(CollapsibleTrigger, "CollapsibleTrigger");
function CollapsibleContent({
  ...props
}) {
  return <CollapsiblePrimitive.CollapsibleContent
    data-slot="collapsible-content"
    {...props}
  />;
}
__name(CollapsibleContent, "CollapsibleContent");
export {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger
};
