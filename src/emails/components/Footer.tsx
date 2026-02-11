import React from "react";
import { Section, Img, Text } from "@react-email/components";
import { COLORS } from "../styles/theme";

export const Footer: React.FC<{ appLogoUrl: string; brandName: string }> = ({ appLogoUrl, brandName }) => (
  
  <Section style={{backgroundColor: COLORS.accent,height: 30,borderTopLeftRadius: 30, WebkitBorderTopRightRadius: 30, padding: "16px 0 24px", textAlign: "center" }}>
    <Img src={appLogoUrl} alt={brandName} width="36" height="36" style={{ borderRadius: 9999, margin: "0 auto" }} />
    <Text style={{ margin: "8px 0 0", fontSize: 12, color: COLORS.muted }}>
{/*       © {new Date().getFullYear()} {brandName}. Todos los derechos reservados. */}
    </Text>
  </Section>
);
