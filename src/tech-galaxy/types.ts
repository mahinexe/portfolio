export type Technology = {
  id: string;
  name: string;
  category: string;
  description: string;
  iconPath: string;
  iconColor: string;
  iconViewBoxSize?: number;
  iconStyle?: "solid" | "line";
  iconFillRule?: "nonzero" | "evenodd";
  usageContext?: string;
};
