// src/emails/OrderConfirmation.tsx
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
import OrderSummary from "./components/OrderSummary";
import { COLORS } from "./styles/theme";
import type { OrderItem } from "../emails/Data/orderData";

type Props = {
  orderNumber: string;
  customerName?: string;
  items: OrderItem[];
  subtotal: number;
  shipping: number;
  total: number;
  supportUrl: string;
  appLogoUrl: string;
  brandName?: string;
};

export const OrderConfirmation: React.FC<Props> = ({
  orderNumber,
  customerName = "Cliente",
  items,
  subtotal,
  shipping,
  total,
  supportUrl,
  appLogoUrl,
  brandName = "Tu Marca",
}) => {
  return (
    <Html>
      <Head />
      <Preview>{`¡Gracias por tu pedido #${orderNumber}!`}</Preview>

      <Body style={{ margin: 0, backgroundColor: COLORS.bg, fontFamily: "Inter, Arial, sans-serif" }}>
        <Container style={{ maxWidth: 600, margin: "0 auto", padding: 24 }}>
          <Section style={{ backgroundColor: COLORS.white, borderRadius: 16, overflow: "hidden", boxShadow: "0 1px 3px rgba(0,0,0,0.06)" }}>
            <Header />

            <Section style={{ padding: 24 }}>
              <Text style={{ margin: "0 0 8px", fontSize: 18, fontWeight: 700, color: COLORS.text, textAlign: "center" }}>
                ¡Gracias por tu pedido!
              </Text>

              <Text style={{ margin: 0, fontSize: 13, color: COLORS.muted, textAlign: "center" }}>
                Tu compra en <strong>{brandName}</strong> ha sido confirmada. A continuación tienes el resumen de tu pedido.
              </Text>

              <OrderSummary items={items} subtotal={subtotal} shipping={shipping} total={total} />

              <Section style={{ marginTop: 20, textAlign: "center" }}>
                <Text style={{ margin: "0 0 10px", fontSize: 14, color: COLORS.text, fontWeight: 600 }}>
                  ¡Estamos aquí para ayudarte!
                </Text>
                <Text style={{ margin: "0 0 14px", fontSize: 12, color: COLORS.muted }}>
                  Si necesitas asistencia, contáctanos.
                </Text>

                <PrimaryButton href={supportUrl}>Iniciar chat con soporte</PrimaryButton>
              </Section>
            </Section>
            <Footer appLogoUrl={appLogoUrl} brandName={brandName} />
          </Section>
        </Container>
      </Body>
    </Html>
  );
};

export default OrderConfirmation;
