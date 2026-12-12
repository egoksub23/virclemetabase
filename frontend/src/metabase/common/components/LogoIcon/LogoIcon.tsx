import { PLUGIN_LOGO_ICON_COMPONENTS } from "metabase/plugins";

interface LogoIconProps {
  width?: number;
  height?: number;
  dark?: boolean;
  fill?: string;
}

export const DefaultLogoIcon = ({ height = 32, width }: LogoIconProps) => {
  // Vircle symbol (light blue / pink), served from app/assets/img.
  return (
    <img
      className="Icon"
      src="app/assets/img/vircle-logo.png"
      alt="Vircle"
      height={height}
      width={width}
      style={{ objectFit: "contain" }}
      data-testid="main-logo"
    />
  );
};

export function LogoIcon(props: LogoIconProps) {
  const [Component = DefaultLogoIcon] = PLUGIN_LOGO_ICON_COMPONENTS;
  return <Component {...props} />;
}
