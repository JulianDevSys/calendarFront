import { Button } from "@react-email/components";
import { COLORS } from "../styles/theme";

type PrimaryButtonProps = {
  href: string;
  children: React.ReactNode;
};

export const PrimaryButton = ({ href, children }: PrimaryButtonProps) => (
  <Button
    href={href}
    style={{
      backgroundColor: COLORS.primary,
      color: "#ffffff",
      fontSize: 14,
      lineHeight: "40px",
      padding: "0 18px",
      borderRadius: 9999,
      textDecoration: "none",
      display: "inline-block",
      fontWeight: 600,
    }}
  >
    {children}
  </Button>
);
