import Image from "next/image";

export default function ImagePlaceholder({
  label,
  image,
  href,
  className = "",
}: {
  label: string;
  image?: string;
  href?: string;
  className?: string;
}) {
  const content = image ? (
    <>
      <Image
        src={image}
        alt={label}
        fill
        sizes="(max-width: 768px) 100vw, 42vw"
        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
      />
      {href && (
        <span aria-hidden="true" className="absolute inset-0 flex items-center justify-center bg-foreground/35 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible/preview:opacity-100">
          <span className="glass-button glass-button--compact">OPEN PROJECT <span aria-hidden="true">→</span></span>
        </span>
      )}
    </>
  ) : (
    <div
      className="w-full h-full flex items-center justify-center grayscale contrast-125 opacity-90 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700"
      style={{
        backgroundImage:
          "repeating-linear-gradient(135deg, rgba(26,26,26,0.06) 0px, rgba(26,26,26,0.06) 1px, transparent 1px, transparent 14px)",
      }}
    >
      <span className="font-mono text-label uppercase tracking-widest text-foreground/50 text-center px-6">
        {label}
      </span>
    </div>
  );

  return (
    <div
      className={`${image ? "relative overflow-hidden" : "border border-editorial-border bg-surface p-1 relative overflow-hidden"} ${className}`}
    >
      {href ? (
        <a href={href} target="_blank" rel="noreferrer" aria-label={`Open project preview: ${label}`} className="group/preview absolute inset-0 z-10 focus-visible:outline-offset-[-3px]">
          {content}
        </a>
      ) : (
        content
      )}
    </div>
  );
}
