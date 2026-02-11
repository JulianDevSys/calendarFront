// src/emails/OrderDelivered.tsx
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
  trackingNumber: string;
  brandName?: string;
  items: OrderItem[];
  reviewUrl: string;
  storeUrl: string;
  appLogoUrl: string;
  subtotal:number;
  shipping:number;
  total:number;
};

export const OrderDelivered: React.FC<Props> = ({
  orderNumber,
  trackingNumber,
  brandName,
  items,
  reviewUrl,
  subtotal,
  shipping,
  total,
  storeUrl,
  appLogoUrl,
}) => {
  return (
    <Html>
      <Head />
      <Preview>{`Tu pedido #${orderNumber} ha sido entregado`}</Preview>

      <Body style={{ margin: 0, backgroundColor: COLORS.bg, fontFamily: "Inter, Arial, sans-serif" }}>
        <Container style={{ maxWidth: 600, margin: "0 auto", padding: 24 }}>
          <Section
            style={{
              backgroundColor: COLORS.white,
              borderRadius: 16,
              overflow: "hidden",
              boxShadow: "0 1px 3px rgba(0,0,0,0.06)",
            }}
          >
            <Header />

            <Section style={{ padding: 24 }}>
              {/* Título */}
              <Text
                style={{
                  margin: "0 0 16px",
                  fontSize: 20,
                  fontWeight: 700,
                  textAlign: "center",
                  color: COLORS.text,
                }}
              >
                ¡Felicidades!
              </Text>

              <Text
                style={{
                  margin: "0 0 16px",
                  fontSize: 14,
                  lineHeight: "20px",
                  color: COLORS.text,
                  textAlign: "center",
                }}
              >
                Tu pedido de <strong>{brandName}</strong> está en casa.  
                El pedido <strong>#{orderNumber}</strong> con número de guía{" "}
                <strong>#{trackingNumber}</strong> ha sido entregado satisfactoriamente.
              </Text>

              <Text
                style={{
                  margin: "0 0 20px",
                  fontSize: 13,
                  color: COLORS.muted,
                  textAlign: "center",
                }}
              >
                Nos encantaría saber qué te pareció. Te invitamos a dejar una reseña
                en nuestro sitio web.
              </Text>


               <OrderSummary items={items} subtotal={subtotal} shipping={shipping} total={total} hideTotals hideDetails/>
              <Section style={{ marginTop: 32, textAlign: "center" }}>
                <Text
                  style={{
                    fontSize: 15,
                    fontWeight: 600,
                    margin: "0 0 12px",
                    color: COLORS.text,
                  }}
                >
                  ¡Gracias por elegirnos!  
                  Esperamos verte de nuevo pronto.
                </Text>

                <PrimaryButton href={storeUrl}>
                  Visitar local virtual
                </PrimaryButton>
              </Section>
            </Section>

            <Footer appLogoUrl={appLogoUrl} brandName={brandName} />
          </Section>
        </Container>
      </Body>
    </Html>
  );
};

export default OrderDelivered;
