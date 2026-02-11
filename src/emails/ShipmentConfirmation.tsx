// src/emails/OrderShipped.tsx
import React from "react";
import {
  Html,
  Head,
  Preview,
  Body,
  Container,
  Section,
  Text,
} from "@react-email/components";

import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import { PrimaryButton } from "./components/PrimaryButton";
import { COLORS } from "./styles/theme";

type Props = {
  brandName: string;
  trackingNumber: string;
  trackingUrl: string;
  supportUrl: string;
  appLogoUrl: string;
};

export const OrderShipped: React.FC<Props> = ({
  brandName,
  trackingNumber,
  trackingUrl,
  supportUrl,
  appLogoUrl,
}) => {
  return (
    <Html>
      <Head />
      <Preview>{`Tu pedido de ${brandName} ha sido enviado 🚚`}</Preview>

      <Body style={{ margin: 0, backgroundColor: COLORS.bg, fontFamily: "Inter, Arial, sans-serif" }}>
        <Container style={{ maxWidth: 600, margin: "0 auto", padding: 24 }}>
          <Section style={{ backgroundColor: COLORS.white, borderRadius: 16, overflow: "hidden", boxShadow: "0 1px 3px rgba(0,0,0,0.06)" }}>
            <Header />

            {/* Contenido principal */}
            <Section style={{ padding: 24, textAlign: "center" }}>
              <Text style={{ margin: "0 0 12px", fontSize: 20, fontWeight: 700, color: COLORS.text }}>
                ¡Buenas noticias!
              </Text>

              <Text style={{ margin: "0 0 14px", fontSize: 14, color: COLORS.text }}>
                Tu pedido de <strong>{brandName}</strong> ha sido enviado.<br />
                El número de tu guía es <strong>{trackingNumber}</strong>. 
                Puedes rastrear tu paquete en vivo haciendo clic en el botón de abajo.
              </Text>

              <PrimaryButton href={trackingUrl}>
                Quiero rastrear mi pedido
              </PrimaryButton>

              <Text style={{ margin: "20px 0 0", fontSize: 12, color: COLORS.muted }}>
                Te recomendamos monitorear el progreso del envío para asegurarte de estar disponible para recibirlo.
              </Text>
            </Section>

            {/* Soporte */}
            <Section style={{ padding: 24, textAlign: "center" }}>
              <Text style={{ margin: "0 0 10px", fontSize: 14, fontWeight: 700, color: COLORS.text }}>
                Si tienes alguna pregunta, no dudes en contactarnos.
              </Text>

              <PrimaryButton href={supportUrl}>
                Iniciar chat con soporte
              </PrimaryButton>
            </Section>

            <Footer appLogoUrl={appLogoUrl} brandName={brandName} />
          </Section>
        </Container>
      </Body>
    </Html>
  );
};

export default OrderShipped;
