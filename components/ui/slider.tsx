import { Slider as SliderPrimitive } from "@base-ui/react/slider";

import { cn } from "@/lib/utils";

/** A slider's name, and it is required rather than optional.
 *
 *  Base UI draws the thumb as a visually hidden `<input type="range">` that is
 *  focusable and in the accessibility tree, so a slider with no name is
 *  announced as "slider, 44" — a number and no noun. There is no visible label
 *  to fall back on either: every one of these sits under a heading and beside
 *  a printed value, which a sighted reader joins up and a screen reader does
 *  not. Three of the five on this site shipped without one.
 *
 *  Optional is what let that happen, so the type is what fixes it: a slider
 *  with no name now fails the build rather than the audit.
 *
 *  **An array names each thumb.** A two-thumb range given one string announces
 *  both ends identically — "Rate, 24" and "Rate, 85" — which tells you the
 *  values and not which one you are holding.
 *
 *  `thumbLabel` and not `aria-label`, and the name is the whole point: this
 *  prop never reaches the element it is written on. `<Slider>` renders a root,
 *  a control, a track and one thumb per value, and the name goes on the thumbs,
 *  which is why a list of them is legal here and would be nonsense on an
 *  attribute. Written as `aria-label` it read as an HTML attribute holding an
 *  array — `jsx-a11y/aria-proptypes` said so on every build, and it was right
 *  about the markup and wrong only about the component being markup. */
type SliderProps = Omit<SliderPrimitive.Root.Props, "aria-label"> & {
  thumbLabel: string | string[];
};

function Slider({
  className,
  defaultValue,
  value,
  min = 0,
  max = 100,
  onValueChange,
  onValueCommitted,
  thumbLabel,
  ...props
}: SliderProps) {
  const given = value ?? defaultValue;
  const _values = Array.isArray(given)
    ? given
    : given != null
      ? [given]
      : [min, max];

  // Base UI decides array-or-number twice and disagrees with itself: the root
  // reads the shape of the value prop, the control counts the thumbs. Hand a
  // one-thumb slider `value={[n]}` and the arrow keys give back `[n]` while a
  // pointer drag gives back a bare `n`, so a caller written for either shape
  // reads `undefined` from the other and prints $NaN. The published type
  // already promises the shape that went in comes back — this keeps it.
  const shape = (v: number | readonly number[]) =>
    Array.isArray(given)
      ? Array.isArray(v)
        ? v
        : [v]
      : Array.isArray(v)
        ? v[0]
        : v;

  return (
    <SliderPrimitive.Root
      className={cn("data-horizontal:w-full data-vertical:h-full", className)}
      data-slot="slider"
      defaultValue={defaultValue}
      value={value}
      min={min}
      max={max}
      onValueChange={
        onValueChange && ((v, details) => onValueChange(shape(v), details))
      }
      onValueCommitted={
        onValueCommitted &&
        ((v, details) => onValueCommitted(shape(v), details))
      }
      thumbAlignment="edge"
      {...props}
    >
      <SliderPrimitive.Control className="relative flex w-full touch-none items-center select-none data-disabled:opacity-50 data-vertical:h-full data-vertical:min-h-40 data-vertical:w-auto data-vertical:flex-col">
        <SliderPrimitive.Track
          data-slot="slider-track"
          className="relative grow overflow-hidden rounded-full bg-muted select-none data-horizontal:h-1 data-horizontal:w-full data-vertical:h-full data-vertical:w-1"
        >
          <SliderPrimitive.Indicator
            data-slot="slider-range"
            className="bg-primary select-none data-horizontal:h-full data-vertical:w-full"
          />
        </SliderPrimitive.Track>
        {Array.from({ length: _values.length }, (_, index) => (
          <SliderPrimitive.Thumb
            data-slot="slider-thumb"
            key={index}
            aria-label={
              Array.isArray(thumbLabel)
                ? (thumbLabel[index] ?? thumbLabel[0])
                : thumbLabel
            }
            className="relative block size-6 shrink-0 rounded-full border border-ring bg-white ring-ring/50 transition-[color,box-shadow] select-none hover:ring-3 focus-visible:ring-3 focus-visible:outline-hidden active:ring-3 disabled:pointer-events-none disabled:opacity-50"
          />
        ))}
      </SliderPrimitive.Control>
    </SliderPrimitive.Root>
  );
}

export { Slider };
