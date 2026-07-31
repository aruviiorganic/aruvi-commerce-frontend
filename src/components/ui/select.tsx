import * as React from "react";

import { cn } from "./lib/utils";

function Select({ ...props }: React.ComponentProps<"select">) {
  return <select data-slot="select" className={cn("w-full rounded-md border border-input bg-background px-3 py-2 text-sm", props.className)} {...props} />;
}

function SelectTrigger({ className, ...props }: React.ComponentProps<"button">) {
  return <button type="button" data-slot="select-trigger" className={cn("flex w-full items-center justify-between rounded-md border border-input bg-background px-3 py-2 text-sm", className)} {...props} />;
}

function SelectValue({ placeholder }: { placeholder?: string }) {
  return <span>{placeholder}</span>;
}

function SelectContent({ children, className }: React.PropsWithChildren<{ className?: string }>) {
  return <div className={cn("mt-1 rounded-md border bg-white p-1 shadow-sm", className)}>{children}</div>;
}

function SelectItem({ children, className, value }: React.PropsWithChildren<{ className?: string; value: string }>) {
  return <option value={value} className={cn("block rounded px-2 py-1 text-sm", className)}>{children}</option>;
}

export { Select, SelectTrigger, SelectValue, SelectContent, SelectItem };
