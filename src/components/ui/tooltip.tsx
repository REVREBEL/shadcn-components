import * as TooltipPrimitive from "@radix-ui/react-tooltip";
import { isValidElement, type ComponentPropsWithoutRef, type ReactElement, type ReactNode } from "react";
import { cn } from "@/lib/utils";

const TooltipProvider = TooltipPrimitive.Provider;
const Tooltip = TooltipPrimitive.Root;
function TooltipTrigger({
  render,
  asChild,
  children,
  ...props
}: ComponentPropsWithoutRef<typeof TooltipPrimitive.Trigger> & { render?: unknown }) {
  if (isValidElement(render)) {
    return (
      <TooltipPrimitive.Trigger asChild {...props}>
        {render as ReactElement}
      </TooltipPrimitive.Trigger>
    );
  }
  return (
    <TooltipPrimitive.Trigger asChild={asChild} {...props}>
      {children}
    </TooltipPrimitive.Trigger>
  );
}

function TooltipContent({ className, sideOffset = 6, ...props }: ComponentPropsWithoutRef<typeof TooltipPrimitive.Content>) {
  return (
    <TooltipPrimitive.Portal>
      <TooltipPrimitive.Content
        sideOffset={sideOffset}
        className={cn(
          "z-50 rounded-md bg-foreground px-2 py-1 text-xs text-background shadow-lift",
          className,
        )}
        {...props}
      />
    </TooltipPrimitive.Portal>
  );
}

export { Tooltip, TooltipTrigger, TooltipContent, TooltipProvider };
