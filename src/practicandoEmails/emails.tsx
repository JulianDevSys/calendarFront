import { useEffect, useState } from "react";
import { render } from "@react-email/render";
import { demoOrder } from "../emails/Data/orderData";

// Importamos los tres templates
import OrderConfirmation from "../emails/OrderConfirmation";
import OrderShipped from "../emails/ShipmentConfirmation";
import OrderDelivered from "../emails/OrderDelivered";

type EmailType = "confirmation" | "shipped" | "delivered";

export default function Emails() {
  const [html, setHtml] = useState<string>("");
  const [emailType, setEmailType] = useState<EmailType>("delivered"); 

  useEffect(() => {
    async function generateEmail() {
      let output = "";

      if (emailType === "confirmation") {
        output = await render(
          <OrderConfirmation
            orderNumber={demoOrder.orderNumber}
            customerName={demoOrder.customerName}
            items={demoOrder.items}
            subtotal={demoOrder.subtotal}
            shipping={demoOrder.shipping}
            total={demoOrder.total}
            supportUrl={demoOrder.supportUrl}
            appLogoUrl={demoOrder.appLogoUrl}
            brandName={demoOrder.brandName}
          />
        );
      }

      if (emailType === "shipped") {
        output = await render(
          <OrderShipped
            brandName={demoOrder.brandName}
            trackingNumber="1Z999AA10123456784"
            trackingUrl="https://www.ups.com/track?loc=es_ES&tracknum=1Z999AA10123456784"
            supportUrl={demoOrder.supportUrl}
            appLogoUrl={demoOrder.appLogoUrl}
          />
        );
      }

      if (emailType === "delivered") {
        output = await render(
          <OrderDelivered
            orderNumber={demoOrder.orderNumber}
            trackingNumber="1Z999AA10123456784"
            items={demoOrder.items}
            subtotal={demoOrder.subtotal}
            shipping={demoOrder.shipping}
            total={demoOrder.total}
            reviewUrl="https://tu-sitio.com/review/123"
            storeUrl="https://tu-sitio.com"
            appLogoUrl={demoOrder.appLogoUrl}
            brandName={demoOrder.brandName}
          />
        );
      }

      setHtml(output);
    }

    generateEmail();
  }, [emailType]); 

  return (
    <div
      style={{
        background: "#111827",
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: 24,
      }}
    >
      <div style={{ marginBottom: 16, display: "flex", gap: 8 }}>
        <button onClick={() => setEmailType("confirmation")}>📩 Confirmation</button>
        <button onClick={() => setEmailType("shipped")}>🚚 Shipped</button>
        <button onClick={() => setEmailType("delivered")}>📦 Delivered</button>
      </div>

      <iframe
        srcDoc={html}
        style={{
          width: "100%",
          height: "90vh",
          border: "1px solid #333",
          borderRadius: "12px",
          background: "white",
        }}
        title="Vista previa del Email"
      />
    </div>
  );
}
