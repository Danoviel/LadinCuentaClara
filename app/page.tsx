import Faq from "./Faq";

export default function Home() {
  return (
    <>
      <nav style={{ "position": 'fixed', "top": '0', "left": '0', "right": '0', "zIndex": '1000', "height": '64px', "background": 'rgba(31,78,121,0.97)', "backdropFilter": 'blur(12px)', "display": 'flex', "alignItems": 'center', "padding": '0 24px', "borderBottom": '1px solid rgba(255,255,255,0.08)' }}>
        <div style={{ "maxWidth": '1200px', "width": '100%', "margin": '0 auto', "display": 'flex', "alignItems": 'center', "justifyContent": 'space-between' }}>
          <div style={{ "display": 'flex', "alignItems": 'center', "gap": '10px' }}>
            <div style={{ "width": '52px', "height": '52px', "background": 'white', "borderRadius": '50%', "display": 'flex', "alignItems": 'center', "justifyContent": 'center', "flexShrink": '0', "padding": '4px', "boxShadow": '0 2px 10px rgba(0,0,0,0.18)' }}>
              <img src="/logo-cuentaclara.png" alt="Logo CuentaClara" style={{ "width": '100%', "height": '100%', "objectFit": 'contain' }} />
            </div>
            <span style={{ "fontSize": '18px', "fontWeight": '800', "color": 'white', "letterSpacing": '-0.5px' }}>CuentaClara</span>
          </div>
          <div style={{ "display": 'flex', "alignItems": 'center', "gap": '28px' }}>
            <a href="#como-funciona" style={{ "color": 'rgba(255,255,255,0.8)', "textDecoration": 'none', "fontSize": '14px', "fontWeight": '500' }}>Cómo funciona</a>
            <a href="#modos" style={{ "color": 'rgba(255,255,255,0.8)', "textDecoration": 'none', "fontSize": '14px', "fontWeight": '500' }}>Modos</a>
            <a href="#planes" style={{ "color": 'rgba(255,255,255,0.8)', "textDecoration": 'none', "fontSize": '14px', "fontWeight": '500' }}>Planes</a>
            <a href="#descargar" style={{ "background": '#ED7D31', "color": 'white', "textDecoration": 'none', "fontSize": '14px', "fontWeight": '700', "padding": '9px 18px', "borderRadius": '8px', "whiteSpace": 'nowrap' }}>Descargar gratis</a>
          </div>
        </div>
      </nav>


      <section data-screen-label="Hero" style={{ "minHeight": '100vh', "background": '#1F4E79', "paddingTop": '64px', "position": 'relative', "overflow": 'hidden', "display": 'flex', "alignItems": 'center' }}>
        <div style={{ "position": 'absolute', "top": '-80px', "right": '-100px', "width": '480px', "height": '480px', "borderRadius": '50%', "background": 'radial-gradient(circle, rgba(112,173,71,0.18) 0%, transparent 70%)', "pointerEvents": 'none' }}></div>
        <div style={{ "position": 'absolute', "bottom": '80px', "left": '-80px', "width": '360px', "height": '360px', "borderRadius": '50%', "background": 'radial-gradient(circle, rgba(237,125,49,0.12) 0%, transparent 70%)', "pointerEvents": 'none' }}></div>

        <div style={{ "maxWidth": '1200px', "width": '100%', "margin": '0 auto', "padding": '80px 24px 100px', "display": 'flex', "alignItems": 'center', "gap": '60px', "position": 'relative', "zIndex": '1' }}>
          
          <div style={{ "flex": '1', "minWidth": '0', "animation": 'fadeUp 0.9s ease both' }}>
            <div style={{ "display": 'inline-flex', "alignItems": 'center', "gap": '8px', "background": 'rgba(255,255,255,0.1)', "border": '1px solid rgba(255,255,255,0.18)', "borderRadius": '100px', "padding": '6px 14px', "marginBottom": '28px' }}>
              <span style={{ "fontSize": '15px' }}>🇵🇪</span>
              <span style={{ "fontSize": '12px', "color": 'rgba(255,255,255,0.9)', "fontWeight": '700', "letterSpacing": '0.5px', "textTransform": 'uppercase' }}>App peruana para negocios reales</span>
            </div>
            <h1 style={{ "fontSize": 'clamp(38px, 4.5vw, 60px)', "fontWeight": '900', "color": 'white', "lineHeight": '1.08', "letterSpacing": '-1.5px', "marginBottom": '22px' }}>
              Organiza tus facturas<br />
              <span style={{ "color": '#70AD47' }}>y tus Yapes.</span><br />
              Sabe cuánto ganas.
            </h1>
            <p style={{ "fontSize": 'clamp(16px, 1.8vw, 19px)', "color": 'rgba(255,255,255,0.75)', "lineHeight": '1.65', "maxWidth": '480px', "marginBottom": '36px' }}>
              La app que escanea las facturas de tu negocio <strong style={{ "color": 'white' }}>Y</strong> suma tus Yapes automáticamente — al final del mes te dice exactamente cuánto ganaste, <strong style={{ "color": 'white' }}>sin que escribas nada</strong>.
            </p>
            <div style={{ "display": 'flex', "alignItems": 'center', "gap": '16px', "flexWrap": 'wrap', "marginBottom": '36px' }}>
              <a href="#descargar" style={{ "display": 'inline-flex', "alignItems": 'center', "gap": '12px', "background": '#111827', "color": 'white', "textDecoration": 'none', "padding": '15px 26px', "borderRadius": '14px', "border": '1.5px solid rgba(255,255,255,0.15)', "fontWeight": '700' }}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="M5 4v16l7-4 7 4V4H5z" fill="white" opacity=".9"></path></svg>
                <div style={{ "lineHeight": '1.2' }}>
                  <div style={{ "fontSize": '10px', "opacity": '0.55', "letterSpacing": '1px', "textTransform": 'uppercase' }}>Disponible en</div>
                  <div style={{ "fontSize": '17px', "fontWeight": '800', "letterSpacing": '-0.2px' }}>Google Play</div>
                </div>
              </a>
              <div style={{ "color": 'rgba(255,255,255,0.55)', "fontSize": '14px', "fontWeight": '500' }}>✓ Es gratis &nbsp;·&nbsp; ✓ Sin tarjeta</div>
            </div>
            <div style={{ "display": 'flex', "gap": '10px', "flexWrap": 'wrap' }}>
              <div style={{ "display": 'flex', "alignItems": 'center', "gap": '6px', "background": 'rgba(255,255,255,0.08)', "border": '1px solid rgba(255,255,255,0.12)', "borderRadius": '8px', "padding": '8px 12px' }}>
                <div style={{ "width": '7px', "height": '7px', "borderRadius": '50%', "background": '#70AD47', "flexShrink": '0' }}></div>
                <span style={{ "fontSize": '12px', "color": 'rgba(255,255,255,0.85)', "fontWeight": '600' }}>Con RUC · SUNAT</span>
              </div>
              <div style={{ "display": 'flex', "alignItems": 'center', "gap": '6px', "background": 'rgba(255,255,255,0.08)', "border": '1px solid rgba(255,255,255,0.12)', "borderRadius": '8px', "padding": '8px 12px' }}>
                <div style={{ "width": '7px', "height": '7px', "borderRadius": '50%', "background": '#ED7D31', "flexShrink": '0' }}></div>
                <span style={{ "fontSize": '12px', "color": 'rgba(255,255,255,0.85)', "fontWeight": '600' }}>Sin RUC · Informal</span>
              </div>
              <div style={{ "display": 'flex', "alignItems": 'center', "gap": '6px', "background": 'rgba(255,255,255,0.08)', "border": '1px solid rgba(255,255,255,0.12)', "borderRadius": '8px', "padding": '8px 12px' }}>
                <div style={{ "width": '7px', "height": '7px', "borderRadius": '50%', "background": 'rgba(255,255,255,0.6)', "flexShrink": '0' }}></div>
                <span style={{ "fontSize": '12px', "color": 'rgba(255,255,255,0.85)', "fontWeight": '600' }}>Modo ambos</span>
              </div>
            </div>
          </div>

          
          <div style={{ "flexShrink": '0', "animation": 'fadeUp 0.9s 0.18s ease both' }}>
            <div style={{ "position": 'relative' }}>
              <div style={{ "width": '300px', "maxWidth": '40vw', "height": 'auto', "background": '#071524', "borderRadius": '40px', "border": '8px solid #1a3a5c', "boxShadow": '0 40px 100px rgba(0,0,0,0.55), 0 0 0 1px rgba(255,255,255,0.05)', "position": 'relative', "overflow": 'hidden', "animation": 'float 5s ease-in-out infinite' }}>
                <img alt="App CuentaClara en el celular" src="/phone-mockup.png" style={{ "width": '100%', "height": 'auto', "display": 'block', "borderRadius": '32px' }} />
              </div>
              <div style={{ "position": 'absolute', "top": '50%', "left": '50%', "transform": 'translate(-50%, -50%)', "width": '320px', "height": '420px', "background": 'radial-gradient(ellipse, rgba(112,173,71,0.18) 0%, transparent 65%)', "zIndex": '-1', "pointerEvents": 'none' }}></div>
            </div>
          </div>
        </div>

        
        <div style={{ "position": 'absolute', "bottom": '0', "left": '0', "right": '0', "overflow": 'hidden', "pointerEvents": 'none', "lineHeight": '0' }}>
          <svg viewBox="0 0 1440 68" preserveAspectRatio="none" style={{ "display": 'block', "width": '100%', "height": '68px' }}><path d="M0,34 C360,72 720,4 1080,44 C1260,64 1380,18 1440,34 L1440,68 L0,68 Z" fill="white"></path></svg>
        </div>
      </section>


      <section data-screen-label="Stats" style={{ "background": 'white', "padding": '72px 24px' }}>
        <div style={{ "maxWidth": '1100px', "margin": '0 auto', "display": 'grid', "gridTemplateColumns": '1fr 1fr 1fr', "gap": '24px' }}>
          <div style={{ "background": '#F4F7FC', "borderRadius": '20px', "padding": '32px 28px', "textAlign": 'center', "border": '1.5px solid #e4ecf5' }}>
            <div style={{ "fontSize": '52px', "fontWeight": '900', "color": '#1F4E79', "letterSpacing": '-2.5px', "lineHeight": '1', "marginBottom": '10px' }}>68.6%</div>
            <div style={{ "fontSize": '15px', "fontWeight": '700', "color": '#1F4E79', "marginBottom": '6px' }}>quieren la app</div>
            <div style={{ "fontSize": '13px', "color": '#94a3b8', "lineHeight": '1.5' }}>Interesados o muy interesados entre 121 negocios encuestados en Lima</div>
          </div>
          <div style={{ "background": '#FFF7F3', "borderRadius": '20px', "padding": '32px 28px', "textAlign": 'center', "border": '1.5px solid #fce8db' }}>
            <div style={{ "fontSize": '52px', "fontWeight": '900', "color": '#ED7D31', "letterSpacing": '-2.5px', "lineHeight": '1', "marginBottom": '10px' }}>49.6%</div>
            <div style={{ "fontSize": '15px', "fontWeight": '700', "color": '#c9640f', "marginBottom": '6px' }}>perdió documentos</div>
            <div style={{ "fontSize": '13px', "color": '#94a3b8', "lineHeight": '1.5' }}>Ha perdido documentos importantes de su negocio en algún momento</div>
          </div>
          <div style={{ "background": '#F2FAF0', "borderRadius": '20px', "padding": '32px 28px', "textAlign": 'center', "border": '1.5px solid #ceecc4' }}>
            <div style={{ "fontSize": '52px', "fontWeight": '900', "color": '#70AD47', "letterSpacing": '-2.5px', "lineHeight": '1', "marginBottom": '10px' }}>12M</div>
            <div style={{ "fontSize": '15px', "fontWeight": '700', "color": '#2d6e25', "marginBottom": '6px' }}>usuarios Yape en Perú</div>
            <div style={{ "fontSize": '13px', "color": '#94a3b8', "lineHeight": '1.5' }}>El pago digital que CuentaClara lee automáticamente (BCP 2024)</div>
          </div>
        </div>
      </section>


      <section id="como-funciona" data-screen-label="Como Funciona" style={{ "background": '#F4F7FC', "padding": '80px 24px' }}>
        <div style={{ "maxWidth": '1060px', "margin": '0 auto' }}>
          <div style={{ "textAlign": 'center', "marginBottom": '64px' }}>
            <div style={{ "display": 'inline-block', "background": '#1F4E79', "color": 'white', "fontSize": '11px', "fontWeight": '800', "letterSpacing": '1.5px', "textTransform": 'uppercase', "padding": '5px 16px', "borderRadius": '100px', "marginBottom": '18px' }}>Súper simple</div>
            <h2 style={{ "fontSize": 'clamp(30px, 4vw, 48px)', "fontWeight": '900', "color": '#1a2438', "letterSpacing": '-1.2px', "marginBottom": '14px' }}>¿Cómo funciona?<br /><span style={{ "color": '#ED7D31' }}>En 3 pasos.</span></h2>
            <p style={{ "fontSize": '18px', "color": '#64748b', "maxWidth": '460px', "margin": '0 auto' }}>Sin configuraciones raras. Sin tutoriales largos. En serio, así de fácil.</p>
          </div>
          <div style={{ "display": 'flex', "alignItems": 'flex-start', "maxWidth": '920px', "margin": '0 auto' }}>
            
            <div style={{ "flex": '1', "textAlign": 'center', "padding": '0 20px' }}>
              <div style={{ "width": '80px', "height": '80px', "background": '#1F4E79', "borderRadius": '22px', "display": 'flex', "alignItems": 'center', "justifyContent": 'center', "margin": '0 auto 22px', "boxShadow": '0 10px 28px rgba(31,78,121,0.3)' }}>
                <svg width="38" height="38" viewBox="0 0 38 38" fill="none"><rect x="8" y="5" width="16" height="22" rx="3" fill="white" opacity=".9"></rect><path d="M12 11h8M12 16h6" stroke="#1F4E79" strokeWidth="1.8" strokeLinecap="round"></path><circle cx="28" cy="29" r="7" fill="#ED7D31"></circle><path d="M25.5 29l1.5 1.5L30.5 27" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"></path></svg>
              </div>
              <div style={{ "display": 'inline-block', "background": '#1F4E79', "color": 'white', "fontSize": '10px', "fontWeight": '800', "letterSpacing": '1px', "padding": '3px 10px', "borderRadius": '100px', "marginBottom": '14px', "textTransform": 'uppercase' }}>Paso 1</div>
              <h3 style={{ "fontSize": '20px', "fontWeight": '800', "color": '#1a2438', "marginBottom": '10px', "letterSpacing": '-0.3px' }}>Sacas la foto</h3>
              <p style={{ "fontSize": '14px', "color": '#64748b', "lineHeight": '1.65' }}>Foto de tu factura, boleta o recibo. O captura de tu Yape/Plin. Así nomás, desde tu cámara.</p>
            </div>
            
            <div style={{ "paddingTop": '32px', "flexShrink": '0', "display": 'flex', "alignItems": 'center' }}>
              <svg width="36" height="36" viewBox="0 0 36 36" fill="none"><path d="M8 18h20M22 12l6 6-6 6" stroke="#70AD47" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"></path></svg>
            </div>
            
            <div style={{ "flex": '1', "textAlign": 'center', "padding": '0 20px' }}>
              <div style={{ "width": '80px', "height": '80px', "background": '#70AD47', "borderRadius": '22px', "display": 'flex', "alignItems": 'center', "justifyContent": 'center', "margin": '0 auto 22px', "boxShadow": '0 10px 28px rgba(112,173,71,0.3)' }}>
                <svg width="38" height="38" viewBox="0 0 38 38" fill="none"><circle cx="19" cy="19" r="13" fill="white" opacity=".15"></circle><circle cx="19" cy="19" r="9" fill="white" opacity=".2"></circle><path d="M14 19l4 4 7-8" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"></path></svg>
              </div>
              <div style={{ "display": 'inline-block', "background": '#70AD47', "color": 'white', "fontSize": '10px', "fontWeight": '800', "letterSpacing": '1px', "padding": '3px 10px', "borderRadius": '100px', "marginBottom": '14px', "textTransform": 'uppercase' }}>Paso 2</div>
              <h3 style={{ "fontSize": '20px', "fontWeight": '800', "color": '#1a2438', "marginBottom": '10px', "letterSpacing": '-0.3px' }}>La app lo hace sola</h3>
              <p style={{ "fontSize": '14px', "color": '#64748b', "lineHeight": '1.65' }}>Lee el monto, la fecha, extrae el RUC si existe y detecta si es ingreso o gasto — guardado en la categoría correcta, automáticamente.</p>
            </div>
            
            <div style={{ "paddingTop": '32px', "flexShrink": '0', "display": 'flex', "alignItems": 'center' }}>
              <svg width="36" height="36" viewBox="0 0 36 36" fill="none"><path d="M8 18h20M22 12l6 6-6 6" stroke="#70AD47" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"></path></svg>
            </div>
            
            <div style={{ "flex": '1', "textAlign": 'center', "padding": '0 20px' }}>
              <div style={{ "width": '80px', "height": '80px', "background": '#ED7D31', "borderRadius": '22px', "display": 'flex', "alignItems": 'center', "justifyContent": 'center', "margin": '0 auto 22px', "boxShadow": '0 10px 28px rgba(237,125,49,0.3)' }}>
                <svg width="38" height="38" viewBox="0 0 38 38" fill="none"><rect x="8" y="22" width="5" height="11" rx="2" fill="white" opacity=".7"></rect><rect x="16.5" y="17" width="5" height="16" rx="2" fill="white" opacity=".85"></rect><rect x="25" y="11" width="5" height="22" rx="2" fill="white"></rect></svg>
              </div>
              <div style={{ "display": 'inline-block', "background": '#ED7D31', "color": 'white', "fontSize": '10px', "fontWeight": '800', "letterSpacing": '1px', "padding": '3px 10px', "borderRadius": '100px', "marginBottom": '14px', "textTransform": 'uppercase' }}>Paso 3</div>
              <h3 style={{ "fontSize": '20px', "fontWeight": '800', "color": '#1a2438', "marginBottom": '10px', "letterSpacing": '-0.3px' }}>Tu resumen mensual</h3>
              <p style={{ "fontSize": '14px', "color": '#64748b', "lineHeight": '1.65' }}>Al cierre del mes: cuánto entró, cuánto salió, cuánto te queda. Sin haber escrito una sola cosa.</p>
            </div>
          </div>
        </div>
      </section>


      <section id="modos" data-screen-label="Modos" style={{ "background": 'white', "padding": '80px 24px' }}>
        <div style={{ "maxWidth": '1000px', "margin": '0 auto' }}>
          <div style={{ "textAlign": 'center', "marginBottom": '56px' }}>
            <h2 style={{ "fontSize": 'clamp(30px, 4vw, 48px)', "fontWeight": '900', "color": '#1a2438', "letterSpacing": '-1.2px', "marginBottom": '14px' }}>Para ti, sin importar<br /><span style={{ "color": '#1F4E79' }}>cómo llevas tu negocio</span></h2>
            <p style={{ "fontSize": '18px', "color": '#64748b', "maxWidth": '500px', "margin": '0 auto' }}>Con RUC o sin RUC. Bodega o TikTok. CuentaClara tiene un modo hecho para ti.</p>
          </div>
          <div style={{ "display": 'grid', "gridTemplateColumns": '1fr 1fr', "gap": '24px', "marginBottom": '24px' }}>
            
            <div style={{ "background": '#F0F5FB', "border": '2px solid #1F4E79', "borderRadius": '22px', "padding": '36px 32px' }}>
              <div style={{ "display": 'flex', "alignItems": 'center', "gap": '12px', "marginBottom": '22px' }}>
                <div style={{ "width": '46px', "height": '46px', "background": '#1F4E79', "borderRadius": '12px', "display": 'flex', "alignItems": 'center', "justifyContent": 'center', "flexShrink": '0' }}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><rect x="3" y="2" width="14" height="18" rx="2.5" fill="white"></rect><path d="M6 7h8M6 11h6M6 15h4" stroke="#1F4E79" strokeWidth="1.6" strokeLinecap="round"></path></svg>
                </div>
                <div>
                  <div style={{ "fontSize": '11px', "color": '#1F4E79', "fontWeight": '700', "textTransform": 'uppercase', "letterSpacing": '0.8px' }}>Modo</div>
                  <div style={{ "fontSize": '19px', "fontWeight": '800', "color": '#1F4E79', "letterSpacing": '-0.4px' }}>Negocio Formal</div>
                </div>
              </div>
              <p style={{ "fontSize": '14px', "color": '#4a5568', "marginBottom": '20px', "lineHeight": '1.55' }}>Para <strong>bodegueros y comerciantes con RUC</strong>. SUNAT ya no es un dolor de cabeza.</p>
              <ul style={{ "listStyle": 'none', "display": 'flex', "flexDirection": 'column', "gap": '11px', "marginBottom": '22px' }}>
                <li style={{ "display": 'flex', "alignItems": 'flex-start', "gap": '9px', "fontSize": '14px', "color": '#2d3748' }}><span style={{ "color": '#70AD47', "fontWeight": '700', "flexShrink": '0' }}>✓</span>Escanea facturas, boletas y recibos con OCR</li>
                <li style={{ "display": 'flex', "alignItems": 'flex-start', "gap": '9px', "fontSize": '14px', "color": '#2d3748' }}><span style={{ "color": '#70AD47', "fontWeight": '700', "flexShrink": '0' }}>✓</span>Extrae RUC, monto y fecha automáticamente</li>
                <li style={{ "display": 'flex', "alignItems": 'flex-start', "gap": '9px', "fontSize": '14px', "color": '#2d3748' }}><span style={{ "color": '#70AD47', "fontWeight": '700', "flexShrink": '0' }}>✓</span>Organiza tus documentos para SUNAT</li>
                <li style={{ "display": 'flex', "alignItems": 'flex-start', "gap": '9px', "fontSize": '14px', "color": '#2d3748' }}><span style={{ "color": '#70AD47', "fontWeight": '700', "flexShrink": '0' }}>✓</span>Exporta Excel limpio para tu contador</li>
                <li style={{ "display": 'flex', "alignItems": 'flex-start', "gap": '9px', "fontSize": '14px', "color": '#2d3748' }}><span style={{ "color": '#70AD47', "fontWeight": '700', "flexShrink": '0' }}>✓</span>También registra tus cobros por Yape/Plin</li>
              </ul>
              <div style={{ "paddingTop": '18px', "borderTop": '1px solid rgba(31,78,121,0.12)', "fontSize": '13px', "color": '#1F4E79', "fontWeight": '600' }}>👔 Ideal para: bodegueros, bazares, ferreterías, papelerías</div>
            </div>
            
            <div style={{ "background": '#F2FAF0', "border": '2px solid #70AD47', "borderRadius": '22px', "padding": '36px 32px' }}>
              <div style={{ "display": 'flex', "alignItems": 'center', "gap": '12px', "marginBottom": '22px' }}>
                <div style={{ "width": '46px', "height": '46px', "background": '#70AD47', "borderRadius": '12px', "display": 'flex', "alignItems": 'center', "justifyContent": 'center', "flexShrink": '0' }}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="7" r="4" fill="white"></circle><path d="M4 21c0-4.4 3.6-8 8-8s8 3.6 8 8" stroke="white" strokeWidth="2" strokeLinecap="round"></path></svg>
                </div>
                <div>
                  <div style={{ "fontSize": '11px', "color": '#2d6e25', "fontWeight": '700', "textTransform": 'uppercase', "letterSpacing": '0.8px' }}>Modo</div>
                  <div style={{ "fontSize": '19px', "fontWeight": '800', "color": '#2d6e25', "letterSpacing": '-0.4px' }}>Emprendedor Libre</div>
                </div>
              </div>
              <p style={{ "fontSize": '14px', "color": '#4a5568', "marginBottom": '20px', "lineHeight": '1.55' }}>Para <strong>vendedores de TikTok, delivery e independientes</strong>. Sin mencionar SUNAT.</p>
              <ul style={{ "listStyle": 'none', "display": 'flex', "flexDirection": 'column', "gap": '11px', "marginBottom": '22px' }}>
                <li style={{ "display": 'flex', "alignItems": 'flex-start', "gap": '9px', "fontSize": '14px', "color": '#2d3748' }}><span style={{ "color": '#70AD47', "fontWeight": '700', "flexShrink": '0' }}>✓</span>Lee capturas de Yape/Plin como ingresos</li>
                <li style={{ "display": 'flex', "alignItems": 'flex-start', "gap": '9px', "fontSize": '14px', "color": '#2d3748' }}><span style={{ "color": '#70AD47', "fontWeight": '700', "flexShrink": '0' }}>✓</span>Guarda gastos sin necesitar RUC ni factura</li>
                <li style={{ "display": 'flex', "alignItems": 'flex-start', "gap": '9px', "fontSize": '14px', "color": '#2d3748' }}><span style={{ "color": '#70AD47', "fontWeight": '700', "flexShrink": '0' }}>✓</span>Clasifica automáticamente ingreso vs gasto</li>
                <li style={{ "display": 'flex', "alignItems": 'flex-start', "gap": '9px', "fontSize": '14px', "color": '#2d3748' }}><span style={{ "color": '#70AD47', "fontWeight": '700', "flexShrink": '0' }}>✓</span>Resumen mensual: cuánto ganaste este mes</li>
                <li style={{ "display": 'flex', "alignItems": 'flex-start', "gap": '9px', "fontSize": '14px', "color": '#2d3748' }}><span style={{ "color": '#70AD47', "fontWeight": '700', "flexShrink": '0' }}>✓</span>Sin mencionar SUNAT ni términos tributarios</li>
              </ul>
              <div style={{ "paddingTop": '18px', "borderTop": '1px solid rgba(112,173,71,0.18)', "fontSize": '13px', "color": '#2d6e25', "fontWeight": '600' }}>🛍️ Ideal para: TikTok/IG sellers, delivery, peluqueros, técnicos</div>
            </div>
          </div>
          
          <div style={{ "background": 'linear-gradient(135deg, #1a3d65 0%, #1e5c22 100%)', "borderRadius": '18px', "padding": '24px 32px', "display": 'flex', "alignItems": 'center', "justifyContent": 'space-between', "gap": '20px', "flexWrap": 'wrap' }}>
            <div>
              <div style={{ "fontSize": '17px', "fontWeight": '800', "color": 'white', "marginBottom": '4px', "letterSpacing": '-0.3px' }}>🔗 Modo Ambos — Activa los dos al mismo tiempo</div>
              <div style={{ "fontSize": '14px', "color": 'rgba(255,255,255,0.75)' }}>Para el bodeguero que tiene RUC <strong style={{ "color": 'white' }}>Y</strong> también cobra por Yape. Lo mejor de los dos mundos.</div>
            </div>
            <div style={{ "background": 'rgba(255,255,255,0.12)', "border": '1px solid rgba(255,255,255,0.2)', "borderRadius": '10px', "padding": '10px 18px', "flexShrink": '0' }}>
              <div style={{ "color": 'white', "fontSize": '13px', "fontWeight": '700', "whiteSpace": 'nowrap' }}>Incluido en todos los planes ✓</div>
            </div>
          </div>
        </div>
      </section>


      <section data-screen-label="Beneficios" style={{ "background": '#1F4E79', "padding": '80px 24px' }}>
        <div style={{ "maxWidth": '980px', "margin": '0 auto' }}>
          <div style={{ "textAlign": 'center', "marginBottom": '56px' }}>
            <h2 style={{ "fontSize": 'clamp(30px, 4vw, 48px)', "fontWeight": '900', "color": 'white', "letterSpacing": '-1.2px', "marginBottom": '14px' }}>¿Por qué <span style={{ "color": '#70AD47' }}>CuentaClara</span>?</h2>
            <p style={{ "fontSize": '18px', "color": 'rgba(255,255,255,0.6)', "maxWidth": '440px', "margin": '0 auto' }}>Números reales, para tu negocio real.</p>
          </div>
          <div style={{ "display": 'grid', "gridTemplateColumns": '1fr 1fr', "gap": '20px' }}>
            <div style={{ "background": 'rgba(255,255,255,0.06)', "border": '1px solid rgba(255,255,255,0.1)', "borderRadius": '20px', "padding": '28px', "display": 'flex', "gap": '18px' }}>
              <div style={{ "width": '52px', "height": '52px', "background": 'rgba(237,125,49,0.18)', "borderRadius": '14px', "display": 'flex', "alignItems": 'center', "justifyContent": 'center', "flexShrink": '0' }}>
                <svg width="26" height="26" viewBox="0 0 26 26" fill="none"><path d="M13 3L3 22h20L13 3z" fill="#ED7D31"></path><path d="M13 11v5M13 18.5v.5" stroke="white" strokeWidth="2" strokeLinecap="round"></path></svg>
              </div>
              <div>
                <div style={{ "fontSize": '34px', "fontWeight": '900', "color": '#ED7D31', "letterSpacing": '-1px', "lineHeight": '1', "marginBottom": '5px' }}>S/. 850</div>
                <div style={{ "fontSize": '15px', "fontWeight": '700', "color": 'white', "marginBottom": '6px' }}>al año en multas evitadas</div>
                <div style={{ "fontSize": '13px', "color": 'rgba(255,255,255,0.5)', "lineHeight": '1.6' }}>Tener documentos organizados previene multas SUNAT. Calculado en negocios similares al tuyo.</div>
              </div>
            </div>
            <div style={{ "background": 'rgba(255,255,255,0.06)', "border": '1px solid rgba(255,255,255,0.1)', "borderRadius": '20px', "padding": '28px', "display": 'flex', "gap": '18px' }}>
              <div style={{ "width": '52px', "height": '52px', "background": 'rgba(112,173,71,0.18)', "borderRadius": '14px', "display": 'flex', "alignItems": 'center', "justifyContent": 'center', "flexShrink": '0' }}>
                <svg width="26" height="26" viewBox="0 0 26 26" fill="none"><circle cx="13" cy="13" r="9.5" stroke="#70AD47" strokeWidth="2"></circle><path d="M13 8v5.5l3.5 2.5" stroke="#70AD47" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path></svg>
              </div>
              <div>
                <div style={{ "fontSize": '34px', "fontWeight": '900', "color": '#70AD47', "letterSpacing": '-1px', "lineHeight": '1', "marginBottom": '5px' }}>47 min</div>
                <div style={{ "fontSize": '15px', "fontWeight": '700', "color": 'white', "marginBottom": '6px' }}>por semana recuperados</div>
                <div style={{ "fontSize": '13px', "color": 'rgba(255,255,255,0.5)', "lineHeight": '1.6' }}>Tiempo que dejas de perder buscando facturas, sumando Yapes a mano o cuadrando cuentas.</div>
              </div>
            </div>
            <div style={{ "background": 'rgba(255,255,255,0.06)', "border": '1px solid rgba(255,255,255,0.1)', "borderRadius": '20px', "padding": '28px', "display": 'flex', "gap": '18px' }}>
              <div style={{ "width": '52px', "height": '52px', "background": 'rgba(255,255,255,0.1)', "borderRadius": '14px', "display": 'flex', "alignItems": 'center', "justifyContent": 'center', "flexShrink": '0' }}>
                <svg width="26" height="26" viewBox="0 0 26 26" fill="none"><path d="M5 13a8 8 0 0116 0" stroke="white" strokeWidth="1.8" strokeLinecap="round"></path><circle cx="13" cy="13" r="3" fill="white" opacity=".9"></circle><path d="M3 13h2M21 13h2M13 3v2M13 21v2" stroke="white" strokeWidth="1.8" strokeLinecap="round" opacity=".5"></path></svg>
              </div>
              <div>
                <div style={{ "fontSize": '34px', "fontWeight": '900', "color": 'white', "letterSpacing": '-1px', "lineHeight": '1', "marginBottom": '5px' }}>Offline</div>
                <div style={{ "fontSize": '15px', "fontWeight": '700', "color": 'white', "marginBottom": '6px' }}>Funciona sin internet</div>
                <div style={{ "fontSize": '13px', "color": 'rgba(255,255,255,0.5)', "lineHeight": '1.6' }}>Escanea y registra sin señal. Todo se sincroniza cuando vuelve la conexión.</div>
              </div>
            </div>
            <div style={{ "background": 'rgba(255,255,255,0.06)', "border": '1px solid rgba(255,255,255,0.1)', "borderRadius": '20px', "padding": '28px', "display": 'flex', "gap": '18px' }}>
              <div style={{ "width": '52px', "height": '52px', "background": 'rgba(112,173,71,0.18)', "borderRadius": '14px', "display": 'flex', "alignItems": 'center', "justifyContent": 'center', "flexShrink": '0' }}>
                <svg width="26" height="26" viewBox="0 0 26 26" fill="none"><rect x="4" y="4" width="18" height="18" rx="4" stroke="#70AD47" strokeWidth="2"></rect><path d="M8 13l3.5 3.5 7-7" stroke="#70AD47" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path></svg>
              </div>
              <div>
                <div style={{ "fontSize": '34px', "fontWeight": '900', "color": '#70AD47', "letterSpacing": '-1px', "lineHeight": '1', "marginBottom": '5px' }}>AES-256</div>
                <div style={{ "fontSize": '15px', "fontWeight": '700', "color": 'white', "marginBottom": '6px' }}>Seguridad bancaria</div>
                <div style={{ "fontSize": '13px', "color": 'rgba(255,255,255,0.5)', "lineHeight": '1.6' }}>Cifrado bancario + Ley 29733 Perú. Tus documentos solo los ves tú.</div>
              </div>
            </div>
          </div>
        </div>
      </section>


      <section id="planes" data-screen-label="Planes" style={{ "background": '#F4F7FC', "padding": '80px 24px' }}>
        <div style={{ "maxWidth": '860px', "margin": '0 auto' }}>
          <div style={{ "textAlign": 'center', "marginBottom": '56px' }}>
            <h2 style={{ "fontSize": 'clamp(30px, 4vw, 48px)', "fontWeight": '900', "color": '#1a2438', "letterSpacing": '-1.2px', "marginBottom": '14px' }}>Precios que<br /><span style={{ "color": '#1F4E79' }}>tienen sentido</span></h2>
            <p style={{ "fontSize": '18px', "color": '#64748b', "maxWidth": '460px', "margin": '0 auto' }}>Empieza gratis. Cuando necesites más, cuesta menos que un almuerzo.</p>
          </div>
          <div style={{ "display": 'grid', "gridTemplateColumns": '1fr 1fr', "gap": '22px' }}>
            
            <div style={{ "background": 'white', "border": '2px solid #e2e8f0', "borderRadius": '24px', "padding": '38px 30px' }}>
              <div style={{ "marginBottom": '28px' }}>
                <div style={{ "fontSize": '12px', "fontWeight": '700', "color": '#94a3b8', "textTransform": 'uppercase', "letterSpacing": '1px', "marginBottom": '6px' }}>Plan</div>
                <div style={{ "fontSize": '26px', "fontWeight": '900', "color": '#1a2438', "marginBottom": '14px' }}>Free</div>
                <div style={{ "display": 'flex', "alignItems": 'baseline', "gap": '4px', "marginBottom": '6px' }}>
                  <span style={{ "fontSize": '46px', "fontWeight": '900', "color": '#1F4E79', "letterSpacing": '-2px', "lineHeight": '1' }}>S/. 0</span>
                  <span style={{ "fontSize": '15px', "color": '#94a3b8' }}>/mes</span>
                </div>
                <div style={{ "fontSize": '13px', "color": '#70AD47', "fontWeight": '700' }}>Siempre gratuito · Sin tarjeta de crédito</div>
              </div>
              <ul style={{ "listStyle": 'none', "display": 'flex', "flexDirection": 'column', "gap": '11px', "marginBottom": '28px' }}>
                <li style={{ "display": 'flex', "alignItems": 'center', "gap": '9px', "fontSize": '14px', "color": '#2d3748' }}><div style={{ "width": '18px', "height": '18px', "background": '#EBF2FF', "borderRadius": '50%', "display": 'flex', "alignItems": 'center', "justifyContent": 'center', "flexShrink": '0' }}><svg width="10" height="8" viewBox="0 0 10 8" fill="none"><path d="M1.5 4l2.5 2.5L8.5 1" stroke="#1F4E79" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path></svg></div>20 documentos / mes</li>
                <li style={{ "display": 'flex', "alignItems": 'center', "gap": '9px', "fontSize": '14px', "color": '#2d3748' }}><div style={{ "width": '18px', "height": '18px', "background": '#EBF2FF', "borderRadius": '50%', "display": 'flex', "alignItems": 'center', "justifyContent": 'center', "flexShrink": '0' }}><svg width="10" height="8" viewBox="0 0 10 8" fill="none"><path d="M1.5 4l2.5 2.5L8.5 1" stroke="#1F4E79" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path></svg></div>20 capturas Yape/Plin / mes</li>
                <li style={{ "display": 'flex', "alignItems": 'center', "gap": '9px', "fontSize": '14px', "color": '#2d3748' }}><div style={{ "width": '18px', "height": '18px', "background": '#EBF2FF', "borderRadius": '50%', "display": 'flex', "alignItems": 'center', "justifyContent": 'center', "flexShrink": '0' }}><svg width="10" height="8" viewBox="0 0 10 8" fill="none"><path d="M1.5 4l2.5 2.5L8.5 1" stroke="#1F4E79" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path></svg></div>OCR básico</li>
                <li style={{ "display": 'flex', "alignItems": 'center', "gap": '9px', "fontSize": '14px', "color": '#2d3748' }}><div style={{ "width": '18px', "height": '18px', "background": '#EBF2FF', "borderRadius": '50%', "display": 'flex', "alignItems": 'center', "justifyContent": 'center', "flexShrink": '0' }}><svg width="10" height="8" viewBox="0 0 10 8" fill="none"><path d="M1.5 4l2.5 2.5L8.5 1" stroke="#1F4E79" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path></svg></div>Resumen mensual básico</li>
                <li style={{ "display": 'flex', "alignItems": 'center', "gap": '9px', "fontSize": '14px', "color": '#2d3748' }}><div style={{ "width": '18px', "height": '18px', "background": '#EBF2FF', "borderRadius": '50%', "display": 'flex', "alignItems": 'center', "justifyContent": 'center', "flexShrink": '0' }}><svg width="10" height="8" viewBox="0 0 10 8" fill="none"><path d="M1.5 4l2.5 2.5L8.5 1" stroke="#1F4E79" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path></svg></div>500 MB en la nube</li>
                <li style={{ "display": 'flex', "alignItems": 'center', "gap": '9px', "fontSize": '14px', "color": '#2d3748' }}><div style={{ "width": '18px', "height": '18px', "background": '#EBF2FF', "borderRadius": '50%', "display": 'flex', "alignItems": 'center', "justifyContent": 'center', "flexShrink": '0' }}><svg width="10" height="8" viewBox="0 0 10 8" fill="none"><path d="M1.5 4l2.5 2.5L8.5 1" stroke="#1F4E79" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path></svg></div>Modo offline incluido</li>
                <li style={{ "display": 'flex', "alignItems": 'center', "gap": '9px', "fontSize": '14px', "color": '#cbd5e1' }}><div style={{ "width": '18px', "height": '18px', "background": '#f8f9fa', "borderRadius": '50%', "display": 'flex', "alignItems": 'center', "justifyContent": 'center', "flexShrink": '0' }}><svg width="10" height="8" viewBox="0 0 10 8" fill="none"><path d="M2 2l6 4.5M8 2L2 6.5" stroke="#cbd5e1" strokeWidth="1.4" strokeLinecap="round"></path></svg></div><span style={{ "textDecoration": 'line-through' }}>Exportar Excel/PDF sin marca</span></li>
                <li style={{ "display": 'flex', "alignItems": 'center', "gap": '9px', "fontSize": '14px', "color": '#cbd5e1' }}><div style={{ "width": '18px', "height": '18px', "background": '#f8f9fa', "borderRadius": '50%', "display": 'flex', "alignItems": 'center', "justifyContent": 'center', "flexShrink": '0' }}><svg width="10" height="8" viewBox="0 0 10 8" fill="none"><path d="M2 2l6 4.5M8 2L2 6.5" stroke="#cbd5e1" strokeWidth="1.4" strokeLinecap="round"></path></svg></div><span style={{ "textDecoration": 'line-through' }}>Web app + multi-dispositivo</span></li>
              </ul>
              <a href="#descargar" style={{ "display": 'block', "textAlign": 'center', "background": '#F4F7FC', "color": '#1F4E79', "textDecoration": 'none', "fontSize": '15px', "fontWeight": '700', "padding": '14px', "borderRadius": '12px', "border": '2px solid #dde5f0' }}>Descargar gratis</a>
            </div>
            
            <div style={{ "background": '#1F4E79', "border": '2px solid #1F4E79', "borderRadius": '24px', "padding": '38px 30px', "position": 'relative', "overflow": 'hidden' }}>
              <div style={{ "position": 'absolute', "top": '18px', "right": '18px', "background": '#ED7D31', "color": 'white', "fontSize": '10px', "fontWeight": '800', "letterSpacing": '0.5px', "padding": '4px 12px', "borderRadius": '100px' }}>MÁS POPULAR</div>
              <div style={{ "position": 'absolute', "top": '-70px', "right": '-70px', "width": '200px', "height": '200px', "borderRadius": '50%', "background": 'rgba(255,255,255,0.04)', "pointerEvents": 'none' }}></div>
              <div style={{ "marginBottom": '28px', "position": 'relative' }}>
                <div style={{ "fontSize": '12px', "fontWeight": '700', "color": 'rgba(255,255,255,0.45)', "textTransform": 'uppercase', "letterSpacing": '1px', "marginBottom": '6px' }}>Plan</div>
                <div style={{ "fontSize": '26px', "fontWeight": '900', "color": 'white', "marginBottom": '14px' }}>Premium</div>
                <div style={{ "display": 'flex', "alignItems": 'baseline', "gap": '4px', "marginBottom": '6px' }}>
                  <span style={{ "fontSize": '46px', "fontWeight": '900', "color": 'white', "letterSpacing": '-2px', "lineHeight": '1' }}>S/. 19.90</span>
                  <span style={{ "fontSize": '15px', "color": 'rgba(255,255,255,0.45)' }}>/mes</span>
                </div>
                <div style={{ "fontSize": '13px', "color": '#70AD47', "fontWeight": '700' }}>o S/. 199/año — 2 meses gratis 🎉</div>
              </div>
              <ul style={{ "listStyle": 'none', "display": 'flex', "flexDirection": 'column', "gap": '11px', "marginBottom": '28px', "position": 'relative' }}>
                <li style={{ "display": 'flex', "alignItems": 'center', "gap": '9px', "fontSize": '14px', "color": 'white' }}><div style={{ "width": '18px', "height": '18px', "background": 'rgba(112,173,71,0.25)', "borderRadius": '50%', "display": 'flex', "alignItems": 'center', "justifyContent": 'center', "flexShrink": '0' }}><svg width="10" height="8" viewBox="0 0 10 8" fill="none"><path d="M1.5 4l2.5 2.5L8.5 1" stroke="#70AD47" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path></svg></div><strong>Ilimitados</strong> documentos y Yapes</li>
                <li style={{ "display": 'flex', "alignItems": 'center', "gap": '9px', "fontSize": '14px', "color": 'white' }}><div style={{ "width": '18px', "height": '18px', "background": 'rgba(112,173,71,0.25)', "borderRadius": '50%', "display": 'flex', "alignItems": 'center', "justifyContent": 'center', "flexShrink": '0' }}><svg width="10" height="8" viewBox="0 0 10 8" fill="none"><path d="M1.5 4l2.5 2.5L8.5 1" stroke="#70AD47" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path></svg></div>OCR avanzado — tablas, manuscritos</li>
                <li style={{ "display": 'flex', "alignItems": 'center', "gap": '9px', "fontSize": '14px', "color": 'white' }}><div style={{ "width": '18px', "height": '18px', "background": 'rgba(112,173,71,0.25)', "borderRadius": '50%', "display": 'flex', "alignItems": 'center', "justifyContent": 'center', "flexShrink": '0' }}><svg width="10" height="8" viewBox="0 0 10 8" fill="none"><path d="M1.5 4l2.5 2.5L8.5 1" stroke="#70AD47" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path></svg></div>Gráficos + exportar <strong>Excel/PDF limpio</strong></li>
                <li style={{ "display": 'flex', "alignItems": 'center', "gap": '9px', "fontSize": '14px', "color": 'white' }}><div style={{ "width": '18px', "height": '18px', "background": 'rgba(112,173,71,0.25)', "borderRadius": '50%', "display": 'flex', "alignItems": 'center', "justifyContent": 'center', "flexShrink": '0' }}><svg width="10" height="8" viewBox="0 0 10 8" fill="none"><path d="M1.5 4l2.5 2.5L8.5 1" stroke="#70AD47" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path></svg></div><strong>5 GB</strong> + respaldo automático diario</li>
                <li style={{ "display": 'flex', "alignItems": 'center', "gap": '9px', "fontSize": '14px', "color": 'white' }}><div style={{ "width": '18px', "height": '18px', "background": 'rgba(112,173,71,0.25)', "borderRadius": '50%', "display": 'flex', "alignItems": 'center', "justifyContent": 'center', "flexShrink": '0' }}><svg width="10" height="8" viewBox="0 0 10 8" fill="none"><path d="M1.5 4l2.5 2.5L8.5 1" stroke="#70AD47" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path></svg></div>Android + <strong>Web app</strong> + Tablet</li>
                <li style={{ "display": 'flex', "alignItems": 'center', "gap": '9px', "fontSize": '14px', "color": 'white' }}><div style={{ "width": '18px', "height": '18px', "background": 'rgba(112,173,71,0.25)', "borderRadius": '50%', "display": 'flex', "alignItems": 'center', "justifyContent": 'center', "flexShrink": '0' }}><svg width="10" height="8" viewBox="0 0 10 8" fill="none"><path d="M1.5 4l2.5 2.5L8.5 1" stroke="#70AD47" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path></svg></div>Soporte WhatsApp prioritario</li>
                <li style={{ "display": 'flex', "alignItems": 'center', "gap": '9px', "fontSize": '14px', "color": 'white' }}><div style={{ "width": '18px', "height": '18px', "background": 'rgba(112,173,71,0.25)', "borderRadius": '50%', "display": 'flex', "alignItems": 'center', "justifyContent": 'center', "flexShrink": '0' }}><svg width="10" height="8" viewBox="0 0 10 8" fill="none"><path d="M1.5 4l2.5 2.5L8.5 1" stroke="#70AD47" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path></svg></div>Sin publicidad</li>
              </ul>
              <a href="#descargar" style={{ "display": 'block', "textAlign": 'center', "background": '#ED7D31', "color": 'white', "textDecoration": 'none', "fontSize": '15px', "fontWeight": '800', "padding": '14px', "borderRadius": '12px' }}>Empezar Premium →</a>
            </div>
          </div>
        </div>
      </section>


      <section data-screen-label="Testimonios" style={{ "background": 'white', "padding": '80px 24px' }}>
        <div style={{ "maxWidth": '960px', "margin": '0 auto' }}>
          <div style={{ "textAlign": 'center', "marginBottom": '56px' }}>
            <h2 style={{ "fontSize": 'clamp(30px, 4vw, 48px)', "fontWeight": '900', "color": '#1a2438', "letterSpacing": '-1.2px', "marginBottom": '14px' }}>Lo que dicen<br /><span style={{ "color": '#1F4E79' }}>nuestros usuarios</span></h2>
          </div>
          <div style={{ "display": 'grid', "gridTemplateColumns": '1fr 1fr', "gap": '28px' }}>
            
            <div style={{ "background": '#F4F7FC', "borderRadius": '24px', "padding": '36px 32px', "position": 'relative', "border": '1.5px solid #e2e8f0' }}>
              <div style={{ "position": 'absolute', "top": '20px', "right": '24px', "fontSize": '52px', "color": '#1F4E79', "opacity": '0.07', "lineHeight": '1', "fontFamily": 'Georgia, serif', "pointerEvents": 'none' }}>"</div>
              <div style={{ "display": 'flex', "alignItems": 'center', "gap": '14px', "marginBottom": '20px' }}>
                <div style={{ "width": '50px', "height": '50px', "background": 'linear-gradient(135deg, #1F4E79, #2a6ba8)', "borderRadius": '50%', "display": 'flex', "alignItems": 'center', "justifyContent": 'center', "color": 'white', "fontSize": '20px', "fontWeight": '800', "flexShrink": '0' }}>C</div>
                <div>
                  <div style={{ "fontSize": '15px', "fontWeight": '800', "color": '#1a2438' }}>Don Carlos, 42 años</div>
                  <div style={{ "fontSize": '12px', "color": '#64748b', "marginTop": '2px' }}>🏪 Bodeguero · SJL · RUC activo NRUS</div>
                </div>
              </div>
              <p style={{ "fontSize": '16px', "color": '#2d3748', "lineHeight": '1.72', "fontStyle": 'italic', "marginBottom": '16px' }}>"Necesitaba algo que guardara mis facturas Y me dijera cuánto entré con los Yapes. Todo en un solo lugar."</p>
              <div style={{ "background": 'rgba(237,125,49,0.09)', "borderLeft": '3px solid #ED7D31', "borderRadius": '0 8px 8px 0', "padding": '10px 14px' }}>
                <p style={{ "fontSize": '12px', "color": '#c86010', "fontWeight": '700', "lineHeight": '1.5' }}>💡 Perdió facturas y pagó multa S/. 650. Con CuentaClara, nunca más.</p>
              </div>
            </div>
            
            <div style={{ "background": '#F2FAF0', "borderRadius": '24px', "padding": '36px 32px', "position": 'relative', "border": '1.5px solid #ceecc4' }}>
              <div style={{ "position": 'absolute', "top": '20px', "right": '24px', "fontSize": '52px', "color": '#70AD47', "opacity": '0.13', "lineHeight": '1', "fontFamily": 'Georgia, serif', "pointerEvents": 'none' }}>"</div>
              <div style={{ "display": 'flex', "alignItems": 'center', "gap": '14px', "marginBottom": '20px' }}>
                <div style={{ "width": '50px', "height": '50px', "background": 'linear-gradient(135deg, #70AD47, #2d6e25)', "borderRadius": '50%', "display": 'flex', "alignItems": 'center', "justifyContent": 'center', "color": 'white', "fontSize": '20px', "fontWeight": '800', "flexShrink": '0' }}>L</div>
                <div>
                  <div style={{ "fontSize": '15px', "fontWeight": '800', "color": '#1a2438' }}>Lucía Flores, 24 años</div>
                  <div style={{ "fontSize": '12px', "color": '#64748b', "marginTop": '2px' }}>👗 Vendedora TikTok · Los Olivos · Sin RUC</div>
                </div>
              </div>
              <p style={{ "fontSize": '16px', "color": '#2d3748', "lineHeight": '1.72', "fontStyle": 'italic', "marginBottom": '16px' }}>"Solo quiero saber cuánto gané este mes sin que me cobren impuestos ni me compliquen la vida."</p>
              <div style={{ "background": 'rgba(112,173,71,0.12)', "borderLeft": '3px solid #70AD47', "borderRadius": '0 8px 8px 0', "padding": '10px 14px' }}>
                <p style={{ "fontSize": '12px', "color": '#2d6e25', "fontWeight": '700', "lineHeight": '1.5' }}>💡 Recibía 20-40 Yapes al día sin saber cuánto ganaba. Ahora lo sabe de un vistazo.</p>
              </div>
            </div>
          </div>
        </div>
      </section>


      <section data-screen-label="Encuesta" style={{ "background": '#F0F5FB', "padding": '80px 24px' }}>
        <div style={{ "maxWidth": '960px', "margin": '0 auto' }}>
          <div style={{ "textAlign": 'center', "marginBottom": '48px' }}>
            <div style={{ "display": 'inline-block', "background": '#1F4E79', "color": 'white', "fontSize": '11px', "fontWeight": '800', "letterSpacing": '1.5px', "textTransform": 'uppercase', "padding": '5px 16px', "borderRadius": '100px', "marginBottom": '16px' }}>Investigación validada</div>
            <h2 style={{ "fontSize": 'clamp(26px, 3.5vw, 40px)', "fontWeight": '900', "color": '#1a2438', "letterSpacing": '-0.8px' }}>Encuestamos a <span style={{ "color": '#1F4E79' }}>121 negocios en Lima</span><br />y esto encontramos</h2>
          </div>
          <div style={{ "display": 'grid', "gridTemplateColumns": '1fr 1fr', "gap": '20px' }}>
            <div style={{ "background": 'white', "borderRadius": '20px', "padding": '28px' }}>
              <div style={{ "fontSize": '15px', "fontWeight": '700', "color": '#1a2438', "marginBottom": '20px' }}>📊 Rubros encuestados</div>
              <div style={{ "display": 'flex', "flexDirection": 'column', "gap": '12px' }}>
                <div>
                  <div style={{ "display": 'flex', "justifyContent": 'space-between', "marginBottom": '5px' }}><span style={{ "fontSize": '13px', "color": '#2d3748', "fontWeight": '600' }}>Comercio</span><span style={{ "fontSize": '13px', "color": '#1F4E79', "fontWeight": '800' }}>40.5%</span></div>
                  <div style={{ "height": '7px', "background": '#eef2f7', "borderRadius": '4px' }}><div style={{ "width": '40.5%', "height": '100%', "background": '#1F4E79', "borderRadius": '4px' }}></div></div>
                </div>
                <div>
                  <div style={{ "display": 'flex', "justifyContent": 'space-between', "marginBottom": '5px' }}><span style={{ "fontSize": '13px', "color": '#2d3748', "fontWeight": '600' }}>Servicios</span><span style={{ "fontSize": '13px', "color": '#70AD47', "fontWeight": '800' }}>31.4%</span></div>
                  <div style={{ "height": '7px', "background": '#eef2f7', "borderRadius": '4px' }}><div style={{ "width": '31.4%', "height": '100%', "background": '#70AD47', "borderRadius": '4px' }}></div></div>
                </div>
                <div>
                  <div style={{ "display": 'flex', "justifyContent": 'space-between', "marginBottom": '5px' }}><span style={{ "fontSize": '13px', "color": '#2d3748', "fontWeight": '600' }}>Manufactura</span><span style={{ "fontSize": '13px', "color": '#94a3b8', "fontWeight": '800' }}>12.4%</span></div>
                  <div style={{ "height": '7px', "background": '#eef2f7', "borderRadius": '4px' }}><div style={{ "width": '12.4%', "height": '100%', "background": '#94a3b8', "borderRadius": '4px' }}></div></div>
                </div>
                <div>
                  <div style={{ "display": 'flex', "justifyContent": 'space-between', "marginBottom": '5px' }}><span style={{ "fontSize": '13px', "color": '#2d3748', "fontWeight": '600' }}>Tecnología</span><span style={{ "fontSize": '13px', "color": '#cbd5e1', "fontWeight": '800' }}>8.3%</span></div>
                  <div style={{ "height": '7px', "background": '#eef2f7', "borderRadius": '4px' }}><div style={{ "width": '8.3%', "height": '100%', "background": '#cbd5e1', "borderRadius": '4px' }}></div></div>
                </div>
              </div>
            </div>
            <div style={{ "background": 'white', "borderRadius": '20px', "padding": '28px' }}>
              <div style={{ "fontSize": '15px', "fontWeight": '700', "color": '#1a2438', "marginBottom": '20px' }}>❤️ Interés en la app</div>
              <div style={{ "display": 'flex', "flexDirection": 'column', "gap": '12px' }}>
                <div>
                  <div style={{ "display": 'flex', "justifyContent": 'space-between', "marginBottom": '5px' }}><span style={{ "fontSize": '13px', "color": '#2d3748', "fontWeight": '600' }}>Muy interesado</span><span style={{ "fontSize": '13px', "color": '#ED7D31', "fontWeight": '800' }}>33.9%</span></div>
                  <div style={{ "height": '7px', "background": '#eef2f7', "borderRadius": '4px' }}><div style={{ "width": '33.9%', "height": '100%', "background": '#ED7D31', "borderRadius": '4px' }}></div></div>
                </div>
                <div>
                  <div style={{ "display": 'flex', "justifyContent": 'space-between', "marginBottom": '5px' }}><span style={{ "fontSize": '13px', "color": '#2d3748', "fontWeight": '600' }}>Interesado</span><span style={{ "fontSize": '13px', "color": '#70AD47', "fontWeight": '800' }}>34.7%</span></div>
                  <div style={{ "height": '7px', "background": '#eef2f7', "borderRadius": '4px' }}><div style={{ "width": '34.7%', "height": '100%', "background": '#70AD47', "borderRadius": '4px' }}></div></div>
                </div>
                <div>
                  <div style={{ "display": 'flex', "justifyContent": 'space-between', "marginBottom": '5px' }}><span style={{ "fontSize": '13px', "color": '#2d3748', "fontWeight": '600' }}>Poco interesado</span><span style={{ "fontSize": '13px', "color": '#94a3b8', "fontWeight": '800' }}>19%</span></div>
                  <div style={{ "height": '7px', "background": '#eef2f7', "borderRadius": '4px' }}><div style={{ "width": '19%', "height": '100%', "background": '#94a3b8', "borderRadius": '4px' }}></div></div>
                </div>
                <div>
                  <div style={{ "display": 'flex', "justifyContent": 'space-between', "marginBottom": '5px' }}><span style={{ "fontSize": '13px', "color": '#2d3748', "fontWeight": '600' }}>Nada interesado</span><span style={{ "fontSize": '13px', "color": '#e2e8f0', "fontWeight": '800' }}>12.4%</span></div>
                  <div style={{ "height": '7px', "background": '#eef2f7', "borderRadius": '4px' }}><div style={{ "width": '12.4%', "height": '100%', "background": '#e2e8f0', "borderRadius": '4px' }}></div></div>
                </div>
              </div>
              <div style={{ "marginTop": '16px', "background": '#EBF2FF', "borderRadius": '10px', "padding": '10px 14px', "textAlign": 'center', "fontSize": '13px', "color": '#1F4E79', "fontWeight": '800' }}>68.6% interesados o muy interesados ✓</div>
            </div>
            <div style={{ "background": 'white', "borderRadius": '20px', "padding": '28px', "display": 'flex', "alignItems": 'center', "gap": '20px' }}>
              <div style={{ "fontSize": '50px', "fontWeight": '900', "color": '#ED7D31', "letterSpacing": '-2px', "lineHeight": '1', "flexShrink": '0' }}>74</div>
              <div>
                <div style={{ "fontSize": '14px', "fontWeight": '700', "color": '#1a2438', "marginBottom": '4px' }}>menciones a Clasificación SUNAT</div>
                <div style={{ "fontSize": '13px', "color": '#64748b', "lineHeight": '1.5' }}>La función más pedida: detectar ingreso/gasto automáticamente.</div>
              </div>
            </div>
            <div style={{ "background": 'white', "borderRadius": '20px', "padding": '28px', "display": 'flex', "alignItems": 'center', "gap": '20px' }}>
              <div style={{ "fontSize": '50px', "fontWeight": '900', "color": '#70AD47', "letterSpacing": '-2px', "lineHeight": '1', "flexShrink": '0' }}>72</div>
              <div>
                <div style={{ "fontSize": '14px', "fontWeight": '700', "color": '#1a2438', "marginBottom": '4px' }}>menciones al Escaneo OCR</div>
                <div style={{ "fontSize": '13px', "color": '#64748b', "lineHeight": '1.5' }}>El escaneo automático es la segunda función más valorada.</div>
              </div>
            </div>
          </div>
        </div>
      </section>


      <Faq />


      <section id="descargar" data-screen-label="CTA Final" style={{ "background": '#1F4E79', "padding": '80px 24px', "textAlign": 'center', "position": 'relative', "overflow": 'hidden' }}>
        <div style={{ "position": 'absolute', "top": '-80px', "left": '-80px', "width": '280px', "height": '280px', "borderRadius": '50%', "background": 'radial-gradient(circle, rgba(112,173,71,0.14) 0%, transparent 70%)', "pointerEvents": 'none' }}></div>
        <div style={{ "position": 'absolute', "bottom": '-60px', "right": '-60px', "width": '240px', "height": '240px', "borderRadius": '50%', "background": 'radial-gradient(circle, rgba(237,125,49,0.14) 0%, transparent 70%)', "pointerEvents": 'none' }}></div>
        <div style={{ "maxWidth": '660px', "margin": '0 auto', "position": 'relative', "zIndex": '1' }}>
          <div style={{ "width": '128px', "height": '128px', "background": 'white', "borderRadius": '50%', "display": 'flex', "alignItems": 'center', "justifyContent": 'center', "margin": '0 auto 26px', "padding": '10px', "boxShadow": '0 18px 50px rgba(0,0,0,0.35)' }}>
            <img src="/logo-cuentaclara.png" alt="Logo CuentaClara" style={{ "width": '100%', "height": '100%', "objectFit": 'contain' }} />
          </div>
          <h2 style={{ "fontSize": 'clamp(34px, 5vw, 56px)', "fontWeight": '900', "color": 'white', "letterSpacing": '-1.5px', "marginBottom": '16px', "lineHeight": '1.1' }}>Tu bodega (y tus Yapes)<br />merecen orden.</h2>
          <p style={{ "fontSize": '19px', "color": 'rgba(255,255,255,0.72)', "maxWidth": '500px', "margin": '0 auto 40px', "lineHeight": '1.6' }}>Descarga CuentaClara gratis. En 2 minutos ya estás escaneando tu primera factura.</p>
          <a href="#" style={{ "display": 'inline-flex', "alignItems": 'center', "gap": '12px', "background": '#111827', "color": 'white', "textDecoration": 'none', "padding": '16px 28px', "borderRadius": '14px', "border": '1.5px solid rgba(255,255,255,0.15)', "fontWeight": '700', "marginBottom": '20px' }}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M5 4v16l7-4 7 4V4H5z" fill="white" opacity=".9"></path></svg>
            <div style={{ "lineHeight": '1.2' }}>
              <div style={{ "fontSize": '10px', "opacity": '0.55', "letterSpacing": '1px', "textTransform": 'uppercase' }}>Disponible en</div>
              <div style={{ "fontSize": '18px', "fontWeight": '800', "letterSpacing": '-0.3px' }}>Google Play</div>
            </div>
          </a>
          <p style={{ "fontSize": '13px', "color": 'rgba(255,255,255,0.42)' }}>Solo Android · Plan Free siempre disponible · Sin tarjeta de crédito</p>
        </div>
      </section>


      <footer style={{ "background": '#0c1a2e', "padding": '48px 24px' }}>
        <div style={{ "maxWidth": '1200px', "margin": '0 auto', "display": 'flex', "justifyContent": 'space-between', "alignItems": 'center', "flexWrap": 'wrap', "gap": '24px' }}>
          <div>
            <div style={{ "display": 'flex', "alignItems": 'center', "gap": '10px', "marginBottom": '10px' }}>
              <div style={{ "width": '40px', "height": '40px', "background": 'white', "borderRadius": '50%', "display": 'flex', "alignItems": 'center', "justifyContent": 'center', "flexShrink": '0', "padding": '3px' }}>
                <img src="/logo-cuentaclara.png" alt="Logo CuentaClara" style={{ "width": '100%', "height": '100%', "objectFit": 'contain' }} />
              </div>
              <span style={{ "fontSize": '16px', "fontWeight": '800', "color": 'white', "letterSpacing": '-0.3px' }}>CuentaClara</span>
            </div>
            <p style={{ "fontSize": '13px', "color": 'rgba(255,255,255,0.35)', "maxWidth": '320px', "lineHeight": '1.6' }}>Tus facturas y tus Yapes, todo claro en un solo lugar.<br />CuentaClara S.A.C. · Lima, Perú · 2026</p>
          </div>
          <div style={{ "display": 'flex', "gap": '24px', "alignItems": 'center', "flexWrap": 'wrap' }}>
            <a href="#" style={{ "color": 'rgba(255,255,255,0.4)', "textDecoration": 'none', "fontSize": '13px', "fontWeight": '500' }}>Privacidad</a>
            <a href="#" style={{ "color": 'rgba(255,255,255,0.4)', "textDecoration": 'none', "fontSize": '13px', "fontWeight": '500' }}>Términos</a>
            <a href="#" style={{ "color": 'rgba(255,255,255,0.4)', "textDecoration": 'none', "fontSize": '13px', "fontWeight": '500' }}>TikTok</a>
            <a href="#" style={{ "color": 'rgba(255,255,255,0.4)', "textDecoration": 'none', "fontSize": '13px', "fontWeight": '500' }}>Instagram</a>
            <a href="#" style={{ "color": 'rgba(255,255,255,0.4)', "textDecoration": 'none', "fontSize": '13px', "fontWeight": '500' }}>WhatsApp</a>
          </div>
        </div>
      </footer>
    </>
  );
}
