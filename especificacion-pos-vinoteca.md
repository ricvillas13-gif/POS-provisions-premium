# Especificación de Requerimientos
## Sistema de Punto de Venta — Tienda de Vinos, Quesos y Charcutería

**Versión:** 2.0  
**Fecha:** Abril 2026  
**Tipo de documento:** Especificación Funcional y Técnica  
**Estado:** Borrador para revisión

---

## 1. Descripción del Negocio

Tienda especializada en la venta al menudeo de vinos, quesos y productos de charcutería, con área de consumo en sitio que ofrece tablas de degustación y emparedados. El negocio maneja un catálogo con características especiales por categoría (añadas, regiones, denominaciones, porcentaje de alcohol, peso variable, maduración, caducidad, etc.). El sistema de punto de venta debe reflejar la naturaleza premium del negocio, facilitar la operación diaria y escalar hacia un canal de ventas en línea.

---

## 2. Módulos del Sistema

### 2.1 Punto de Venta (POS) — Mostrador

- Pantalla de venta táctil, optimizada para tablet o pantalla touch de mostrador
- Búsqueda de productos por: nombre, código de barras, **PLU** (código corto de acceso rápido), categoría o referencia interna (SKU)
- Lectura de código de barras mediante lector externo (USB o Bluetooth)
- Carrito de compra con posibilidad de:
  - Modificar cantidad
  - Eliminar producto
  - Aplicar descuento por línea o global (con autorización de supervisor)
  - Agregar notas por producto (ej. "para regalo", "sin envolver")
- Soporte para **combos y productos compuestos** (ej. kit vino + queso + tabla) con precio especial
- Soporte para productos de **peso variable** (quesos y charcutería): ingreso manual de peso o integración directa con báscula (RS-232/USB), con soporte a tara y equivalencias por 100g/kg
- Visualización del precio por 100g / por kg / por botella / por pieza según corresponda
- Pantalla de resumen antes de cobrar (subtotal, descuentos, impuestos, total)
- Módulo de **cobro**:
  - Efectivo (con cálculo de cambio)
  - Tarjeta de crédito/débito mediante **pinpad bancario integrado** (TPV) con conciliación por turno
  - Transferencia electrónica
  - Cobro mixto (combinación de métodos en una sola transacción)
- Impresión de ticket en impresora térmica 80mm o envío digital por correo/WhatsApp
- Ticket con datos fiscales (razón social, RFC, dirección, folio)
- Posibilidad de **facturación electrónica CFDI 4.0** al momento de la venta o de forma diferida; integración con proveedor de timbrado (PAC), no se desarrolla motor fiscal propio
- Manejo de **cortesías** y **consumo interno** con registro de motivo y usuario responsable
- **Confirmación de mayoría de edad** antes de procesar ventas que incluyan vinos (casilla obligatoria)
- Gestión de **ticket de regalo**: versión sin precios para entregar al destinatario
- **Apertura y cierre de caja por turno**: arqueo, declaración de efectivo, conciliación por método de pago, diferencias y comentarios
- Registro de **propinas** (en consumo en sitio y en cobros con tarjeta)

---

### 2.2 Consumo en Sitio (Mesas / Barra)

- Gestión de **mesas y cuentas abiertas**: asignación de número de mesa o identificador de cuenta
- Toma de **comandas** desde tablet de mesero o en el mismo mostrador
- Menú diferenciado para consumo en sitio:
  - **Tablas de degustación**: quesos, charcutería, mixtas, con descripción y contenido
  - **Emparedados y sándwiches**: variantes con ingredientes configurables
  - Bebidas (vinos por copa, no solo por botella)
- Posibilidad de **agregar productos del catálogo general** a una comanda de mesa (botella completa, accesorio, etc.)
- **División de cuenta**: separar una cuenta en múltiples pagos o cobros parciales
- **Traslado de cuenta**: mover consumo de una mesa a otra
- **Fusión de cuentas**: unir dos cuentas en una sola
- Impresión o envío digital de **comanda a cocina/barra** (KDS o impresora de comanda)
- **KDS (Kitchen Display System)**: pantalla en cocina/barra que muestra comandas en tiempo real, con confirmación de preparación y tiempos
- Cobro final de la cuenta con los mismos métodos que el POS de mostrador
- Diferenciación en reportes entre ventas de mostrador y ventas de consumo en sitio

---

### 2.3 Recetas y Ensambles

- Definición de **recetas** para los productos del menú en sitio (tablas, emparedados)
- Cada receta especifica los insumos (quesos, charcutería, pan, acompañamientos), cantidades y unidades
- Al vender un producto del menú, el sistema **descuenta automáticamente los insumos del inventario** según la receta
- Costeo de recetas: cálculo automático del costo de cada platillo con base en los precios de costo de los insumos
- Alerta cuando el costo de un platillo supera el margen definido
- Posibilidad de ajustar recetas sin afectar el historial de ventas anteriores

---

### 2.4 Catálogo de Productos

- Alta, baja y modificación de productos
- Categorías principales: Vinos, Quesos, Charcutería, Accesorios, Menú en Sitio, Otros
- Código de barras, **PLU** (código corto) y/o SKU (identificador de inventario); pueden coexistir
- Múltiples **listas de precio**: mostrador, mayoreo, especial, en línea
- Atributos por categoría:

**Vinos:**
  - Nombre, bodega, país, región, denominación de origen
  - Añada (año de cosecha) — cada añada puede ser un SKU independiente con precio propio
  - Varietal(es) / uva(s)
  - Tipo (tinto, blanco, rosado, espumoso, dulce, fortificado)
  - Porcentaje de alcohol
  - Presentación (750ml, magnum, media botella, copa, etc.)
  - Temperatura de servicio sugerida
  - Notas de cata y descriptores de maridaje (visibles en pantalla del vendedor)
  - Precio de costo y precio de venta
  - Precio por copa (para consumo en sitio)
  - Stock actual y stock mínimo
  - Visible en tienda en línea (sí/no)

**Quesos:**
  - Nombre, origen, tipo de leche (vaca, cabra, oveja, mixto)
  - Tipo de corteza y maduración
  - Familia (fresco, semicurado, curado, azul, etc.)
  - Precio por kg / por pieza
  - Unidad de venta (pieza, gramo)
  - Proveedor y condiciones de conservación
  - **Lote y fecha de caducidad** (FEFO)

**Charcutería:**
  - Nombre, tipo (jamón, salami, chorizo, etc.)
  - Origen, ingredientes principales, alérgenos
  - Precio por kg
  - Proveedor
  - **Lote y fecha de caducidad** (FEFO)

**Menú en Sitio:**
  - Nombre del platillo, descripción, ingredientes visibles
  - Precio de venta y costo calculado por receta
  - Categoría (tabla, emparedado, bebida, etc.)
  - Imagen del platillo
  - Disponibilidad (activo/inactivo por horario o por ingredientes)

- Gestión de **imágenes** de producto (para POS, carta en sitio y tienda en línea)
- Descripción extendida para catálogo online y pantalla de cliente
- Proveedor asociado con precio de costo actualizable por lote

---

### 2.5 Inventario con FEFO

- Registro de entradas de mercancía (recepción de pedidos), con captura de **lote y fecha de caducidad** por partida
- Política **FEFO** (First Expired, First Out): el sistema prioriza la venta y consumo de los productos con fecha de caducidad más próxima; visible en pantalla de venta con alerta de color
- Ajustes de inventario con motivo clasificado: merma por corte, merma por caducidad, robo, cortesía, error de captura
- **Merma por corte** al momento de la venta: campo para registrar gramos perdidos en el corte de queso o charcutería
- Alerta de stock mínimo configurable por producto
- **Alertas FEFO**: productos próximos a caducar (configurable: 3, 7, 15 días)
- Historial de movimientos por producto (entradas, salidas por venta, ajustes)
- Conteo físico de inventario con captura de diferencias y comentario de justificación
- Reporte de inventario valorizado (a costo y a precio de venta)
- Impresión de **etiquetas de anaquel o vitrina** con nombre, precio, lote y fecha de caducidad (impresora de etiquetas 203–300 dpi)

---

### 2.6 Proveedores y Compras

- Catálogo de proveedores (razón social, RFC, contacto, condiciones de pago)
- Órdenes de compra (creación, envío por correo, recepción parcial o total con registro de lote y caducidad)
- Registro de facturas de compra
- Historial de compras por proveedor
- Alerta de productos bajo mínimo para sugerir reabasto automático

---

### 2.7 Degustaciones y Fidelidad

**Módulo de Catas y Degustaciones:**
- Agenda de eventos de cata: fecha, hora, cupo máximo, descripción, precio de entrada
- Registro de asistentes con datos de contacto
- Control de muestras utilizadas en cada cata: productos y cantidades (descuento automático de inventario)
- Conversión a ventas: registro cuando un asistente compra productos tras la cata, asociado al evento
- Generación de **cupones de descuento** para asistentes (monto fijo o porcentaje, con vigencia)

**Programa de Fidelidad:**
- Acumulación de puntos por compra (configurable: MXN gastados = puntos)
- Canje de puntos en compras posteriores
- **Tarjetas regalo (gift cards)**: emisión y redención en mostrador y en tienda en línea
- Historial de puntos por cliente
- Segmentación de clientes por nivel de gasto

---

### 2.8 Clientes

- Base de datos de clientes (nombre, teléfono, correo, RFC para facturación, dirección de envío)
- Historial completo de compras por cliente (mostrador + en línea + consumo en sitio)
- Notas de preferencias (ej. "prefiere blancos minerales", "alérgico a lácteos de vaca", "cliente VIP")
- Programa de lealtad asociado (puntos, nivel, tarjetas regalo)
- Envío de comunicaciones: cumpleaños, invitaciones a catas, novedades, promociones por correo y/o WhatsApp

---

### 2.9 Reportes y Estadísticas

**Operativos:**
- Corte de caja por turno y global diario
- Ventas por día, semana, mes, rango de fechas
- Ventas por categoría y por producto
- Ventas por método de pago con conciliación vs. pinpad bancario
- Comparativo mostrador vs. consumo en sitio vs. tienda en línea
- Reporte de descuentos aplicados (con usuario que los autorizó)
- Reporte de devoluciones y cancelaciones
- Reporte de cupones y gift cards emitidos/redimidos

**Gerenciales (Tableros):**
- **Tablero de margen**: margen bruto por producto, por categoría y global
- **Tablero de mermas**: merma por corte vs. merma por caducidad, impacto en costo
- **Tablero de rotación**: días de inventario por producto, velocidad de venta
- **Alertas FEFO activas**: productos con caducidad próxima y su valor en inventario
- Exportación a Excel / PDF

**Fiscal y Contable:**
- Exportación de ventas e impuestos en **layouts CSV/API** para despacho contable
- Conciliación de CFDI emitidos vs. ventas del período
- Reporte de IVA trasladado y retenido por período

---

### 2.10 Fiscal y Contabilidad

- Integración con **PAC (Proveedor Autorizado de Certificación)** para timbrado de CFDI 4.0
- Emisión de CFDI al momento de la venta (mostrador, en línea o diferida)
- Cancelación de CFDI con motivo SAT
- Conciliación de folios fiscales por período
- Exportación de movimientos en layouts para despacho contable (ventas, impuestos, inventario)
- Integración con **TPV bancaria (pinpad)**: conciliación automática por turno entre ventas con tarjeta y liquidaciones del banco/adquirente
- Registro de comisiones bancarias (MDR) por transacción para control de costos

---

### 2.11 Tienda en Línea y E-commerce

- Catálogo online sincronizado en tiempo real con el inventario del POS: si un producto se agota en tienda, desaparece automáticamente de la tienda online
- Gestión de visibilidad: cada producto puede habilitarse o deshabilitarse para venta en línea de forma independiente
- Proceso de compra:
  - Carrito y checkout
  - Pago en línea mediante **Stripe**: tarjeta de crédito/débito, OXXO Pay, transferencia SPEI, Apple Pay, Google Pay
  - Módulo **antifraude** (Stripe Radar integrado)
- Modalidades de entrega:
  - **Click & Collect** (recolección en tienda con horario seleccionable)
  - **Envío a domicilio** (integración con paquetería o mensajero propio)
- Confirmación automática de pedido por correo y/o WhatsApp
- Panel en el POS para ver, aceptar y procesar pedidos en línea entrantes
- Historial de pedidos online por cliente
- Devoluciones y reembolsos desde el mismo panel (integración con Stripe para reembolso automático)
- **Lealtad y gift cards omnicanal**: los puntos y las tarjetas regalo son válidos tanto en mostrador como en línea
- Página con carrito de configuración premium, acorde con la imagen del negocio
- Soporte para restricción de venta de alcohol en línea (confirmación de mayoría de edad en el checkout)

---

### 2.12 Usuarios y Permisos

- Roles configurables:
  - **Administrador**: acceso total, incluyendo reportes, configuración y descuentos
  - **Cajero / Vendedor**: acceso a POS, consulta básica de inventario
  - **Mesero**: acceso a comandas y cuentas de consumo en sitio
  - **Supervisor**: POS, reportes de turno, autorización de descuentos y cortesías
  - **Almacenista**: inventario y compras, sin acceso a POS
  - **Gerente**: reportes gerenciales, tableros, sin acceso a configuración de sistema
- Inicio de sesión por PIN numérico (rápido en punto de venta) o contraseña
- Bitácora de acciones por usuario (quién hizo qué, cuándo y desde qué dispositivo)
- Apertura y cierre de caja registrados por usuario con timestamp

---

### 2.13 Configuración General

- Datos del negocio (razón social, RFC, dirección, logo, datos de contacto)
- Configuración de impuestos: IVA 16%, exenciones por categoría
- Configuración de métodos de pago habilitados por canal (mostrador / en sitio / en línea)
- Configuración de impresoras (ticket, comanda, etiquetas) por área
- Parámetros de fidelidad (valor de puntos, vigencia, niveles)
- Configuración de horarios de operación y horarios de recolección para pedidos en línea
- Gestión de múltiples listas de precios

---

## 3. Integraciones

| Sistema | Descripción | Prioridad |
|---|---|---|
| **Pinpad bancario (TPV)** | Cobro con tarjeta, conciliación por turno (BBVA, Getnet, Clip, etc.) | Alta |
| **Báscula RS-232/USB** | Peso variable para quesos y charcutería, con soporte a tara | Alta |
| **Impresora térmica 80mm** | Tickets de venta y comandas | Alta |
| **Impresora de etiquetas** | Etiquetas de vitrina/anaquel con lote y caducidad (203–300 dpi) | Alta |
| **KDS / Impresora de comanda** | Pantalla o impresora en cocina/barra para comandas en tiempo real | Media |
| **PAC / SAT** | Facturación electrónica CFDI 4.0 (timbrado) | Alta |
| **Stripe** | Pagos en línea: tarjeta, OXXO, SPEI, Apple Pay, Google Pay, antifraude | Alta |
| **WhatsApp / Correo** | Envío de tickets digitales, confirmaciones de pedido, comunicaciones de fidelidad | Media |
| **Paquetería** | Integración para generación de guías de envío en pedidos en línea | Media |
| **Despacho contable** | Exportación de layouts CSV/API de ventas, impuestos e inventario | Media |

---

## 4. Requerimientos Técnicos e Infraestructura

### 4.1 Plataforma

- Aplicación web accesible desde cualquier navegador moderno (Chrome, Safari, Edge)
- Diseño responsivo adaptado a tablet, PC y laptop
- Arquitectura **cloud-first** con base de datos gestionada, respaldo automático diario y monitoreo de salud del servicio
- Operación **offline en red local** sin internet, con sincronización automática al reconectarse
- Escalable a múltiples cajas y/o sucursales sin cambio de arquitectura
- Acceso remoto para administrador y gerente (reportes y configuración desde cualquier dispositivo)
- Conexión cifrada HTTPS, control de acceso por rol, bitácora de auditoría

### 4.2 Hardware recomendado por sucursal

| Área | Dispositivo | Especificación mínima | Cantidad base |
|---|---|---|---|
| Caja (mostrador) | PC i5/8GB o iPad/Tablet 10" | 128GB SSD, puertos USB suficientes | 1 |
| Báscula | RS-232/USB homologada con POS | Con soporte a tara y equivalencias | 1 |
| TPV bancaria | Pinpad banco/adquirente | Modelo compatible con POS | 1 |
| Impresora de tickets | Térmica 80mm | USB o red LAN | 1 |
| Impresora de etiquetas | Impresora de etiquetas | 203–300 dpi | 1 |
| Meseros / Comandas | Tablet 8–10" | 3–4GB RAM | 2–4 |
| Cocina / Barra | KDS (tablet 10–12" o monitor 22" + miniPC) | 4–8GB RAM | 1 |
| Backoffice | Laptop o PC | i5/8GB | 1 |
| Red | Router empresarial, AP Wi-Fi, switch, UPS | Dual-band | 1 |

### 4.3 Red e Internet

- Velocidad recomendada: ≥50 Mbps simétrico (mínimo operativo: 20 Mbps)
- **Failover 4G** opcional como respaldo de conectividad
- Dos SSIDs separados: uno para dispositivos de operación (tablets, KDS, caja) y otro para clientes/visitantes
- Red local que permita operar POS, báscula, impresoras y KDS sin dependencia de internet

### 4.4 Rango de costos de servicios externos (referencia mensual por sucursal)

| Servicio | Rango estimado MXN/mes |
|---|---|
| Hosting / base de datos en nube | $1,000 – $4,000 |
| Timbrado CFDI | $1,000 – $3,000 |
| Mensajería/WhatsApp/email | $500 – $2,000 |
| Plataforma e-commerce | $1,000 – $3,000 |
| Stripe (comisiones por transacción) | Variable (~3.6% + $3 MXN/transacción) |

---

## 5. Consideraciones Especiales del Negocio

1. **Peso variable con merma por corte**: los quesos y la charcutería se cortan al momento. El sistema registra el peso exacto, calcula el precio automáticamente y permite capturar la merma generada por el corte.

2. **FEFO obligatorio**: dado que quesos y charcutería tienen vida de anaquel limitada, el inventario debe gestionar lotes con fecha de caducidad y alertar cuando hay productos próximos a vencer.

3. **Gestión de añadas**: los vinos pueden tener múltiples añadas del mismo producto con precios distintos. Cada añada se manejará como SKU independiente con campo de año.

4. **Notas de cata y maridaje**: el sistema debe mostrar al vendedor descriptores de cata y sugerencias de maridaje en la pantalla de venta, para apoyo consultivo al cliente.

5. **Ventas para regalo**: ticket de regalo sin precios para entregar al destinatario, ticket normal para el comprador.

6. **Restricción de venta de alcohol**: confirmación de mayoría de edad obligatoria antes de procesar cualquier venta que incluya vinos, tanto en mostrador como en línea.

7. **Canal omnicanal**: el saldo de puntos, gift cards y el historial del cliente deben ser consistentes sin importar si la compra fue en mostrador, en sitio o en línea.

8. **Degustaciones como canal de venta**: las catas deben estar integradas al flujo comercial, con seguimiento de conversión a ventas y registro del impacto en inventario.

---

## 6. Flujos Principales

### Venta en Mostrador
```
[Apertura de caja] → [Búsqueda: nombre / PLU / código de barras]
→ [Ingreso de cantidad o peso (báscula)] → [Revisión de carrito]
→ [Aplicar descuento / gift card / puntos si aplica]
→ [Selección de método de pago] → [Cobro / pinpad]
→ [Ticket impreso o digital] → [¿Requiere CFDI?] → [Emisión CFDI 4.0]
```

### Consumo en Sitio
```
[Apertura de cuenta / asignación de mesa]
→ [Toma de comanda: tablas, emparedados, bebidas]
→ [Comanda enviada a KDS / impresora de barra]
→ [Agregar más consumos durante la visita]
→ [Cierre de cuenta] → [División / cobro] → [Ticket / CFDI]
```

### Pedido en Línea
```
[Cliente navega catálogo online]
→ [Agrega al carrito] → [Confirmación de mayoría de edad (vinos)]
→ [Checkout: datos de envío o selección de horario Click & Collect]
→ [Pago vía Stripe] → [Confirmación por correo/WhatsApp]
→ [Panel POS: recepción y procesamiento del pedido]
→ [Recolección en tienda o despacho a domicilio]
```

---

## 7. Plan de Implementación por Etapas (Referencia)

| Etapa | Nombre | Contenido principal |
|---|---|---|
| **0** | Diagnóstico & Blueprint | Entrevistas, mapeo de procesos, catálogo maestro inicial, PLU, reglas FEFO, KPIs |
| **1** | Base Operativa | POS mostrador, cobro, inventario FEFO, compras/recepción, mermas, cierres por turno, reportes básicos |
| **2** | Consumo en Sitio & Recetas | Mesas/comandas, división de cuentas, propinas, recetas/ensambles con costeo, KDS |
| **3** | Degustaciones & Fidelidad | Agenda de catas, control de muestras, conversión a ventas, cupones, gift cards, puntos |
| **4** | Reportes Gerenciales, Fiscal & Bancos | Tableros de margen/merma/rotación, alertas FEFO, CFDI 4.0, conciliación TPV, conector contable |
| **5** | E-commerce & Omnicanal | Catálogo online sincronizado, Click & Collect, envíos, Stripe, antifraude, fidelidad omnicanal |

---

## 8. Criterios de Aceptación

El sistema se considerará listo para operar en cada etapa cuando:

**Etapa 1 (Base):**
- [ ] Se puede registrar una venta completa en menos de 60 segundos
- [ ] La báscula se integra correctamente y calcula el precio por peso
- [ ] El inventario se actualiza en tiempo real tras cada venta
- [ ] El corte de caja por turno cuadra con todos los movimientos del período
- [ ] Las alertas de stock mínimo y FEFO funcionan correctamente
- [ ] Los tickets incluyen todos los datos fiscales requeridos

**Etapa 2 (Consumo en sitio):**
- [ ] Las comandas llegan al KDS o impresora de barra en menos de 5 segundos
- [ ] La división de cuentas funciona correctamente
- [ ] Los insumos de recetas se descuentan automáticamente del inventario

**Etapa 3 (Degustaciones):**
- [ ] Se puede registrar una cata, sus asistentes y sus muestras con consumo de inventario
- [ ] Los cupones y gift cards se aplican correctamente en el POS

**Etapa 4 (Fiscal):**
- [ ] Los CFDI se timbran correctamente y aparecen en el portal del SAT
- [ ] La conciliación con el adquirente bancario cuadra por turno
- [ ] Los layouts para el despacho contable se generan sin errores

**Etapa 5 (E-commerce):**
- [ ] Un cliente puede realizar una compra completa en línea con Stripe
- [ ] El stock en línea refleja en tiempo real el inventario del POS
- [ ] Los pedidos Click & Collect aparecen en el panel del POS al instante
- [ ] Los puntos y gift cards son válidos tanto en tienda como en línea
- [ ] El administrador puede consultar reportes desde su celular en cualquier momento

---

## 9. Supuestos y Exclusiones

- Los precios no incluyen hardware, comisiones bancarias del adquirente ni servicio de timbrado fiscal
- El sistema no desarrolla motor contable propio; la integración contable es por exportación de layouts CSV/API al despacho
- El catálogo inicial de productos será proporcionado por el negocio en formato Excel para carga masiva
- Los servicios de mensajería (WhatsApp, correo), timbrado y hosting son servicios de terceros con costo adicional
- El dominio y diseño de la tienda en línea se define en conjunto con el negocio durante la Etapa 5

---

## 10. Entregables Esperados del Proveedor

1. Sistema instalado y configurado en el hardware de la tienda
2. Catálogo de productos cargado desde el Excel proporcionado por el negocio
3. Capacitación al personal por área (cajero, mesero, almacenista, administrador) — mínimo 4 horas en total
4. Manual de usuario en español por rol
5. Soporte técnico por al menos 3 meses post-lanzamiento de cada etapa
6. Exportación completa de datos en formato estándar (CSV/JSON) a solicitud del negocio
7. Documentación de la API de integración para desarrollos futuros

---

*Documento versión 2.0 — Generado con base en especificación inicial, propuesta de alcance por etapas e infraestructura, y requerimientos adicionales de consumo en sitio y e-commerce. Pendiente de complementar con catálogo de productos real (Excel/Sheets).*
