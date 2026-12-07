// One stepping stone, the shape from the logo: a soft, lopsided pebble.
export const STONE_PATH = "M4 36 C2 24 16 14 44 12 C70 10 100 12 113 22 C121 29 117 41 104 48 C88 56 58 58 34 54 C16 51 6 45 4 36 Z";
export function Stone({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 120 64" aria-hidden="true" focusable="false">
      <path d={STONE_PATH} />
    </svg>
  );
}
