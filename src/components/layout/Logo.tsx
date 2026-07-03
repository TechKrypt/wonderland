/**
 * Logo — switches between the white and colored logo files
 * in /public depending on the header background.
 */
export function Logo({
  light = false,
  className = "h-[70px] w-auto",
}: {
  light?: boolean;
  className?: string;
}) {
  return (
    <img
      src={light ? "/logo-white.png" : "/logo.png"}
      alt="Rotaract E-Club of Wonderland"
      className={className}
    />
  );
}