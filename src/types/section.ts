export interface StyleConfig {
  backgroundColor?: string;
  textColor?: string;
  padding?: string;
  margin?: string;
  borderRadius?: string;
  textAlign?: "left" | "center" | "right";
}

export interface ResponsiveStyle {
  base: StyleConfig;
  desktop?: StyleConfig;
  tablet?: StyleConfig;
  mobile?: StyleConfig;
}

export interface SectionConfig {
  id: string;
  type: string;
  props: Record<string, any>;
  style: ResponsiveStyle;

  // (next phase will add layout here)
}
