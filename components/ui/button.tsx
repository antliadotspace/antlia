import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "group/btn relative inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 [&_svg]:transition-transform [&:hover_svg.lucide-arrow-right]:translate-x-0.5",
  {
    variants: {
      variant: {
        default:
          "bg-gradient-to-b from-navy-700 to-navy-800 text-primary-foreground shadow-soft-sm ring-1 ring-inset ring-white/10 hover:from-navy-600 hover:to-navy-700 hover:shadow-soft-md hover:-translate-y-0.5 active:translate-y-0 active:shadow-soft-sm",
        accent:
          "bg-gradient-to-b from-constitution-600 to-constitution-700 text-white shadow-soft-sm ring-1 ring-inset ring-white/10 hover:from-constitution-600 hover:to-constitution-600 hover:shadow-soft-md hover:-translate-y-0.5 active:translate-y-0",
        gold:
          "bg-gradient-to-b from-gold-light to-gold text-navy-900 shadow-soft-sm ring-1 ring-inset ring-white/25 hover:shadow-gold-glow hover:-translate-y-0.5 active:translate-y-0",
        outline:
          "border border-navy-800/20 bg-white/70 text-navy-800 shadow-soft-sm backdrop-blur hover:bg-white hover:border-navy-800/35 hover:shadow-soft-md hover:-translate-y-0.5 active:translate-y-0",
        secondary:
          "bg-secondary text-secondary-foreground hover:bg-parchment-dark",
        ghost: "text-navy-800 hover:bg-navy-50",
        link: "text-navy-800 underline-offset-4 hover:underline hover:text-constitution-700",
      },
      size: {
        default: "h-10 px-5 py-2",
        sm: "h-9 rounded-md px-3.5 text-xs",
        lg: "h-12 rounded-md px-7 text-base",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
