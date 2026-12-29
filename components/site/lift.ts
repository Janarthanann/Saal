// The hover cast for a resting card. Not `shadow-soft`: that token opens with
// a 1px ring, which on a card that already carries a hairline draws the edge
// twice. This is the diffusion alone, tinted with the foreground like both
// tokens are.
export const lift =
  "transition-shadow duration-answer ease-answer hover:shadow-[0_2px_6px_-2px_hsl(30_10%_11%/0.05),0_10px_24px_-10px_hsl(30_10%_11%/0.08)] motion-reduce:transition-none";
