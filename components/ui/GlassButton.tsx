import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

type GlassVariant = "primary" | "secondary" | "icon" | "compact";

type SharedProps = {
  children: ReactNode;
  className?: string;
  variant?: GlassVariant;
  arrow?: "right" | "external";
  disabled?: boolean;
  loading?: boolean;
};

type NativeButtonProps = SharedProps &
  Omit<ComponentProps<"button">, keyof SharedProps | "aria-disabled" | "aria-busy"> & {
    href?: never;
    external?: never;
  };

type GlassLinkProps = SharedProps &
  Omit<ComponentProps<typeof Link>, keyof SharedProps | "aria-disabled" | "aria-busy"> & {
    external?: boolean;
  };

export default function GlassButton(props: NativeButtonProps | GlassLinkProps) {
  if (props.href !== undefined) {
    const { href, external, disabled, loading, variant, arrow, className, children, ...linkProps } = props;
    const classes = glassClasses(variant, className);
    const content = glassContent(children, arrow, loading);

    if (disabled || loading) {
      return (
        <span
          role="link"
          id={linkProps.id}
          className={classes}
          aria-label={linkProps["aria-label"]}
          aria-labelledby={linkProps["aria-labelledby"]}
          aria-describedby={linkProps["aria-describedby"]}
          aria-disabled="true"
          aria-busy={loading || undefined}
          title={linkProps.title}
        >
          {content}
        </span>
      );
    }

    return (
      <Link
        {...linkProps}
        href={href}
        target={linkProps.target ?? (external ? "_blank" : undefined)}
        rel={linkProps.rel ?? (external ? "noreferrer" : undefined)}
        prefetch={external || linkProps.download ? false : linkProps.prefetch}
        className={classes}
      >
        {content}
      </Link>
    );
  }

  const { disabled, loading, variant, arrow, className, children, type = "button", ...buttonProps } = props;
  return (
    <button
      {...buttonProps}
      type={type}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={glassClasses(variant, className)}
    >
      {glassContent(children, arrow, loading)}
    </button>
  );
}

function glassClasses(variant: GlassVariant = "secondary", className?: string) {
  return `glass-button glass-button--${variant}${className ? ` ${className}` : ""}`;
}

function glassContent(children: ReactNode, arrow?: SharedProps["arrow"], loading?: boolean) {
  return (
    <>
      {children}
      {arrow && <span className="glass-button__arrow" aria-hidden="true">{arrow === "external" ? "↗" : "→"}</span>}
      {loading && <span className="glass-button__spinner" aria-hidden="true" />}
    </>
  );
}
