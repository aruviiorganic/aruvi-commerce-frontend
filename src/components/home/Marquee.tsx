const items = [
  "Pure Cow Ghee",
  "Coconut Oil",
  "Groundnut Oil",
  "Whole Pepper",
  "Order on WhatsApp",
];

const MarqueeRow = ({ ariaHidden = false }: { ariaHidden?: boolean }) => (
  <div
    aria-hidden={ariaHidden || undefined}
    className="flex shrink-0 items-center"
  >
    {items.map((item) => (
      <span
        key={item}
        className="flex items-center whitespace-nowrap px-6 text-sm font-semibold uppercase tracking-widest"
      >
        {item}
        <span aria-hidden="true" className="pl-12 text-green-300">
          •
        </span>
      </span>
    ))}
  </div>
);

/** Slow scrolling strip under the hero. Pauses on hover and is
 *  disabled for prefers-reduced-motion (see index.css). */
const Marquee = () => (
  <div className="marquee overflow-hidden bg-green-800 py-3 text-white">
    <div className="marquee-track flex w-max">
      <MarqueeRow />
      <MarqueeRow ariaHidden />
    </div>
  </div>
);

export default Marquee;
