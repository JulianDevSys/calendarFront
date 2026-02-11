import { Section } from "@react-email/components";
import { COLORS } from "../styles/theme";

export const Header = () => (
  <Section
    style={{
      backgroundColor: COLORS.accent,
      height: 80,
      borderBottomLeftRadius: 200,
      borderBottomRightRadius: 200,
    }}
  />
);
