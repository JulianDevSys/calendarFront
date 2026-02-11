// src/emails/components/OrderSummary.tsx
import React from "react";
import { Section } from "@react-email/components";
import { ProductRow } from "./ProductRow";
import { Totals } from "./Totals";
import { COLORS } from "../styles/theme";
import type { OrderItem } from "../Data/orderData"


type Props = {
  items: OrderItem[];
  subtotal: number;
  shipping: number;
  total: number;
  hideTotals?: boolean;
  hideDetails?: boolean;
};

export const OrderSummary: React.FC<Props> = ({ items, subtotal, shipping, total, hideTotals,hideDetails = false}) => {

  return (
    <Section style={{ padding: "16px 24px 24px" }}>
      <Section style={{ border: `1px solid ${COLORS.border}`, borderRadius: 12, overflow: "hidden" }}>
        {items.map((it, i) => (
          <ProductRow key={i} item={it}hideDetails={hideDetails} />
        ))}
      </Section>
      <Section style={{ marginTop: 16 }}>
         {!hideTotals &&<Totals subtotal={subtotal} shipping={shipping} total={total} />}
      </Section>
    </Section>
  );
};

export default OrderSummary;
