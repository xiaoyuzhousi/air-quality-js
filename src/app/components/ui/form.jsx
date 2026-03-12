"use client";
var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });
import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import {
  Controller,
  FormProvider,
  useFormContext,
  useFormState
} from "react-hook-form";
import { cn } from "./utils";
import { Label } from "./label";
const Form = FormProvider;
const FormFieldContext = React.createContext(
  {}
);
const FormField = /* @__PURE__ */ __name(({
  ...props
}) => {
  return <FormFieldContext.Provider value={{ name: props.name }}>
      <Controller {...props} />
    </FormFieldContext.Provider>;
}, "FormField");
const useFormField = /* @__PURE__ */ __name(() => {
  const fieldContext = React.useContext(FormFieldContext);
  const itemContext = React.useContext(FormItemContext);
  const { getFieldState } = useFormContext();
  const formState = useFormState({ name: fieldContext.name });
  const fieldState = getFieldState(fieldContext.name, formState);
  if (!fieldContext) {
    throw new Error("useFormField should be used within <FormField>");
  }
  const { id } = itemContext;
  return {
    id,
    name: fieldContext.name,
    formItemId: `${id}-form-item`,
    formDescriptionId: `${id}-form-item-description`,
    formMessageId: `${id}-form-item-message`,
    ...fieldState
  };
}, "useFormField");
const FormItemContext = React.createContext(
  {}
);
function FormItem({ className, ...props }) {
  const id = React.useId();
  return <FormItemContext.Provider value={{ id }}>
      <div
    data-slot="form-item"
    className={cn("grid gap-2", className)}
    {...props}
  />
    </FormItemContext.Provider>;
}
__name(FormItem, "FormItem");
function FormLabel({
  className,
  ...props
}) {
  const { error, formItemId } = useFormField();
  return <Label
    data-slot="form-label"
    data-error={!!error}
    className={cn("data-[error=true]:text-destructive", className)}
    htmlFor={formItemId}
    {...props}
  />;
}
__name(FormLabel, "FormLabel");
function FormControl({ ...props }) {
  const { error, formItemId, formDescriptionId, formMessageId } = useFormField();
  return <Slot
    data-slot="form-control"
    id={formItemId}
    aria-describedby={!error ? `${formDescriptionId}` : `${formDescriptionId} ${formMessageId}`}
    aria-invalid={!!error}
    {...props}
  />;
}
__name(FormControl, "FormControl");
function FormDescription({ className, ...props }) {
  const { formDescriptionId } = useFormField();
  return <p
    data-slot="form-description"
    id={formDescriptionId}
    className={cn("text-muted-foreground text-sm", className)}
    {...props}
  />;
}
__name(FormDescription, "FormDescription");
function FormMessage({ className, ...props }) {
  const { error, formMessageId } = useFormField();
  const body = error ? String(error?.message ?? "") : props.children;
  if (!body) {
    return null;
  }
  return <p
    data-slot="form-message"
    id={formMessageId}
    className={cn("text-destructive text-sm", className)}
    {...props}
  >
      {body}
    </p>;
}
__name(FormMessage, "FormMessage");
export {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
  useFormField
};
