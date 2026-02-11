import React from "react";
import { Row, Column, Img, Text } from "@react-email/components";
import { COLORS } from "../styles/theme";
import { formatCurrency } from "../utils/format";

export type Product = { name: string; qty: number; price: number; imageUrl?: string };

export const ProductRow: React.FC<{ item: Product;  hideDetails?: boolean; }> = ({ item,  hideDetails = false }) => (
  <Row style={{ padding: "12px 16px", }}>
    <Column style={{ width: 56 }}>
      {item.imageUrl ? (
        <Img src={item.imageUrl} alt={item.name} width="48" height="48" style={{ borderRadius: 8, objectFit: "cover" }} />
      ) : (
        <div />
      )}
    </Column>

    <Column>
      <Text style={{ margin: 0, fontSize: 14, color: COLORS.text }}>{item.name}</Text>
      {!hideDetails && (
      <Text style={{ margin: 0, fontSize: 12, color: COLORS.muted }}>Cantidad: {item.qty}</Text>)}
    </Column>

{!hideDetails && (
    <Column style={{ textAlign: "right" }}>
      <Text style={{ margin: 0, fontSize: 14, color: COLORS.text }}>{formatCurrency(item.price * item.qty)}</Text>
    </Column>)}
  </Row>
);
