"use client";

import { useState, type CSSProperties } from "react";

type FaqItem = { q: string; a: string };

const FAQ_ITEMS: FaqItem[] = [
  {
    q: "¿Necesito RUC para usar CuentaClara?",
    a: "¡Para nada! El Modo Emprendedor Libre fue creado exactamente para ti. No necesitas RUC ni SUNAT. Solo descarga la app y empieza a registrar tus Yapes y gastos desde el primer día.",
  },
  {
    q: "¿Cómo lee mis Yapes automáticamente?",
    a: "Sacas una captura de pantalla de tu notificación de Yape o Plin, la subes a la app y listo — el sistema OCR extrae el monto, la fecha y lo guarda como ingreso automáticamente. Sin escribir nada.",
  },
  {
    q: "¿Funciona sin internet?",
    a: "Sí. El modo offline está incluido en ambos planes (Free y Premium). Puedes escanear y registrar sin conexión, y todo se sincroniza cuando vuelve el internet.",
  },
  {
    q: "¿Mis documentos están seguros?",
    a: "Usamos cifrado AES-256 (el mismo de los bancos) y cumplimos con la Ley de Protección de Datos Personales N° 29733 del Perú. Tus documentos solo los ves tú.",
  },
  {
    q: "¿Puedo cancelar el Premium cuando quiero?",
    a: "Sí, cancelas cuando quieras, sin contratos ni penalidades. El plan Free siempre queda disponible con 20 documentos y 20 Yapes al mes, gratis para siempre.",
  },
  {
    q: "¿En qué celulares funciona?",
    a: "CuentaClara es una app Android disponible en Google Play Store. Con el plan Premium también accedes desde la web app en cualquier navegador y en tablet.",
  },
];

const sectionStyle: CSSProperties = { background: "white", padding: "80px 24px" };
const questionStyle: CSSProperties = {
  fontSize: "16px",
  fontWeight: 700,
  color: "#1a2438",
  lineHeight: 1.4,
  textWrap: "pretty",
};
const indicatorStyle: CSSProperties = {
  fontSize: "24px",
  color: "#1F4E79",
  flexShrink: 0,
  fontWeight: 300,
  width: "24px",
  textAlign: "center",
};

export default function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section data-screen-label="FAQ" style={sectionStyle}>
      <div style={{ maxWidth: "760px", margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: "56px" }}>
          <h2
            style={{
              fontSize: "clamp(30px, 4vw, 48px)",
              fontWeight: 900,
              color: "#1a2438",
              letterSpacing: "-1.2px",
              marginBottom: "14px",
            }}
          >
            Preguntas frecuentes
          </h2>
          <p style={{ fontSize: "18px", color: "#64748b" }}>
            ¿Tienes dudas? Aquí están las respuestas.
          </p>
        </div>
        <div style={{ borderTop: "1px solid #e2e8f0" }}>
          {FAQ_ITEMS.map((faq, i) => {
            const isOpen = openIndex === i;
            return (
              <div key={i} style={{ borderBottom: "1px solid #e2e8f0" }}>
                <div
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  style={{
                    padding: "20px 0",
                    cursor: "pointer",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    gap: "16px",
                    userSelect: "none",
                  }}
                >
                  <span style={questionStyle}>{faq.q}</span>
                  <span style={indicatorStyle}>{isOpen ? "−" : "+"}</span>
                </div>
                {isOpen && (
                  <div
                    style={{
                      paddingBottom: "20px",
                      fontSize: "15px",
                      color: "#64748b",
                      lineHeight: 1.75,
                    }}
                  >
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
