import * as React from "react";

/**
 * Minimal Slot: merges its props onto a single child element.
 * Lightweight stand-in for @radix-ui/react-slot.
 */
export const Slot = React.forwardRef<
  HTMLElement,
  React.HTMLAttributes<HTMLElement> & { children?: React.ReactNode }
>(({ children, ...props }, ref) => {
  if (React.isValidElement(children)) {
    const child = children as React.ReactElement<Record<string, unknown>>;
    return React.cloneElement(child, {
      ...props,
      ...child.props,
      className: [
        (props as { className?: string }).className,
        (child.props as { className?: string }).className,
      ]
        .filter(Boolean)
        .join(" "),
      ref,
    } as Record<string, unknown>);
  }
  if (React.Children.count(children) > 1) {
    React.Children.only(null);
  }
  return null;
});
Slot.displayName = "Slot";
