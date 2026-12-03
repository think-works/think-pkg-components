export const compactLayoutQuery = "(max-width: 1366px)";

export function getLayoutSizing({
  preferredWidth,
  compactWidth,
  minPageWidth,
  showSider,
  compact,
}: {
  preferredWidth: number;
  compactWidth: number;
  minPageWidth: number;
  showSider: boolean;
  compact: boolean;
}) {
  const sideWidth = showSider ? (compact ? compactWidth : preferredWidth) : 0;
  return { sideWidth, contentMinWidth: Math.max(0, minPageWidth - sideWidth) };
}
