/**
 * `inset`: a note inside a drawing, on `brand-50`, no shadow.
 * `pinned`: from `md` a note over a drawn screen with a shadow and a dashed pin line to its target;
 * below `md` it sits under its target in the flow, with no pin line and no shadow.
 */
export type DrawnNoteVariant = 'inset' | 'pinned';

/** The side of the note the pin line leaves from, towards its target. */
export type DrawnNotePinSide = 'left' | 'right';

export type DrawnNoteProps = {
  label: string;
  text: string;
  variant: DrawnNoteVariant;
  /** Pinned only; default `right`. */
  pinSide?: DrawnNotePinSide;
  /** Pinned only: length and vertical offset of the pin line; default `top-5 w-7`. */
  pinLineClassName?: string;
  /** Placement classes; for a pinned note the `md:` position over the target, for example `md:absolute md:left-4 md:top-28`. */
  className?: string;
};

const variantClasses: Record<DrawnNoteVariant, { box: string; label: string }> = {
  inset: { box: 'bg-brand-50', label: 'text-brand-dark' },
  pinned: { box: 'relative border border-rule-strong bg-ground md:border-transparent md:shadow-lift', label: 'text-brand' },
};

const pinSideClasses: Record<DrawnNotePinSide, string> = {
  left: 'right-full',
  right: 'left-full',
};

/** A comment drawn on or inside an example screen: a short label, then the text. */
export function DrawnNote({ label, text, variant, pinSide = 'right', pinLineClassName = 'top-5 w-7', className = '' }: DrawnNoteProps) {
  const classes = variantClasses[variant];
  return (
    <div className={`rounded-sm px-3 py-2.5 text-ink ${classes.box} ${className}`.trim()}>
      {variant === 'pinned' ? (
        <span
          className={`absolute hidden h-0 border-t-1.5 border-dashed border-brand md:block ${pinSideClasses[pinSide]} ${pinLineClassName}`}
        />
      ) : null}
      <span className={`block text-drawn-xs font-semibold ${classes.label}`}>{label}</span>
      <span className="block text-drawn-sm">{text}</span>
    </div>
  );
}
