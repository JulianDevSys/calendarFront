import React from "react";
import { Row, Column, Text, Hr } from "@react-email/components";
import { COLORS } from "../styles/theme";
import { formatCurrency } from "../utils/format";

export const Totals: React.FC<{ subtotal: number; shipping: number; total: number }> = ({ subtotal, shipping, total }) => (
  <>
    <Row style={{ marginBottom: 6 }}>
      <Column><Text style={{ margin: 0, color: COLORS.muted }}>Subtotal</Text></Column>
      <Column style={{ textAlign: "right" }}><Text style={{ margin: 0 }}>{formatCurrency(subtotal)}</Text></Column>
    </Row>

    <Row style={{ marginBottom: 6 }}>
      <Column><Text style={{ margin: 0, color: COLORS.muted }}>Envío</Text></Column>
      <Column style={{ textAlign: "right" }}><Text style={{ margin: 0 }}>{formatCurrency(shipping)}</Text></Column>
    </Row>

    <Hr style={{ borderColor: COLORS.border, margin: "12px 0" }} />

    <Row>
      <Column><Text style={{ margin: 0, fontWeight: 700 }}>Total</Text></Column>
      <Column style={{ textAlign: "right" }}><Text style={{ margin: 0, fontWeight: 700 }}>{formatCurrency(total)}</Text></Column>
    </Row>
  </>
);
