import { Button as ButtonPrimitive } from "@base-ui/react/button";
import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";
import { cn } from "./cn";

const variants = cva(
  "inline-flex min-h-12 shrink-0 cursor-pointer items-center justify-center gap-2 gw-rounded-control border border-transparent gw-label whitespace-nowrap gw-focus transition-colors select-none aria-invalid:border-destructive data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-5 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "gw-press-primary bg-primary text-primary-foreground",
        outline: "border-input bg-card text-foreground hover:bg-accent active:bg-accent",
        secondary: "bg-accent text-foreground hover:bg-accent/80 active:bg-accent/80",
        ghost: "text-foreground hover:bg-accent active:bg-accent",
        link: "text-primary underline-offset-4 hover:underline active:underline",
        destructive:
          "gw-press-destructive bg-destructive/10 text-destructive hover:bg-destructive/20 active:bg-destructive/20",
        /** A filled state that is not an achievement. */
        ink: "bg-foreground text-background hover:bg-foreground/85 active:bg-foreground/85",
      },
      size: {
        default: "px-4 py-2",
        sm: "gap-1.5 px-3",
        lg: "h-14 px-6",
        icon: "size-12",
        /** Buttons that split one row between them. */
        share: "min-w-0 flex-1",
      },
    },
    defaultVariants: { variant: "default", size: "default" },
  },
);

/** A link that looks like a button takes these classes. */
export const buttonVariants = (props?: Parameters<typeof variants>[0]) => cn(variants(props));

export type ButtonProps = Omit<ComponentProps<typeof ButtonPrimitive>, "className"> &
  VariantProps<typeof variants> & { className?: string | undefined };

export function Button({ className, variant, size, ...props }: ButtonProps) {
  return (
    <ButtonPrimitive
      data-slot="button"
      className={buttonVariants({ variant, size, className })}
      {...props}
    />
  );
}
