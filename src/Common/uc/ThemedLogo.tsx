import { getLogoSrc } from "../../Component/Header/navItems";

interface Props {
  isAntPro: boolean;
  className?: string;
}

/**
 * The ANT Pro logo drawn from two alpha masks so it follows the active theme:
 * lettering uses --logo-text (default --text-primary) and the accent mark uses
 * --logo-accent (default --bg-secondary). The original logo.png is kept as an
 * invisible <img> so the box keeps the logo's intrinsic size and alt text.
 * Other sites' logos are rendered unchanged.
 */
const ThemedLogo = ({ isAntPro, className = "" }: Props) => {
  const src = getLogoSrc(isAntPro);
  if (!isAntPro) return <img src={src} alt="logo" className={className} />;

  return (
    <span className={`themed-logo ${className}`.trim()}>
      <img src={src} alt="logo" />
      <span className="themed-logo-layer themed-logo-text" aria-hidden="true" />
      <span className="themed-logo-layer themed-logo-accent" aria-hidden="true" />
    </span>
  );
};

export default ThemedLogo;
