export const HERO_SLIDE_INTERVAL_MS = 4000;

export function nextHeroSlide(current: number, slideCount: number) {
  return (current + 1) % slideCount;
}
// Hero工廠 stage (designed slide + photo slides, each with its own copy):
// slides carry text entrances, so they hold longer than the old photo crossfade.
export const HERO_STAGE_INTERVAL_MS = 6500;
