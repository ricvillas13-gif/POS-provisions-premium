# Especificación de Requerimientos
## Sistema de Punto de Venta — Tienda de Vinos, Quesos y Charcutería

**Versión:** 1.0  
**Fecha:** Abril 2026  
**Tipo de documento:** Especificación Funcional y Técnica

---

## 1. Descripción del Negocio

Se trata de una tienda especializada en la venta al menudeo de vinos, quesos y productos de charcutería. El negocio manejará un catálogo de productos con características particulares por categoría (añadas, regiones de origen, denominaciones, porcentaje de alcohol, peso variable en gramos, maduración, etc.). El punto de venta deberá reflejar la naturaleza premium del negocio y facilitar la operación diaria del personal de piso.

---

## 2. Módulos del Sistema

### 2.1 Punto de Venta (POS)

- Pantalla de venta táctil, optimizada para tablet o pantalla touch de mostrador
- Búsqueda de productos por nombre, código de barras, categoría o referencia interna
- Lectura de código de barras mediante lector externo (USB o Bluetooth)
- Carrito de compra con posibilidad de:
  - Modificar cantidad
  - Eliminar producto
  - Aplicar descuento por línea o global (con autorización de supervisor)
  - Agregar notas por producto (ej. "para regalo", "sin envolver")
- Soporte para productos de **peso variable** (quesos y charcutería se venden por gramo/kilo): ingreso manual de peso o integración con báscula
- Visualización del precio por 100g / por kg / por botella según corresponda
- Pantalla de resumen antes de cobrar (subtotal, descuentos, impuestos, total)
- Módulo de **cobro**:
  - Efectivo (con cálculo de cambio)
  - Tarjeta de crédito/débito (integración con terminal bancaria)
  - Transferencia electrónica
  - Cobro mixto (combinación de métodos)
- Impresión de ticket o envío por correo/WhatsApp
- Ticket con datos fiscales (razón social, RFC, dirección, folio)
- Posibilidad de facturación electrónica (CFDI 4.0) al momento de la venta o diferida
- Manejo de **cortesías** y **consumo interno** con registro de motivo

---

### 2.2 Catálogo de Productos

- Alta, baja y modificación de productos
- Categorías principales: Vinos, Quesos, Charcutería, Accesorios, Otros
- Atributos por categoría:

**Vinos:**
  - Nombre, bodega, país, región, denominación de origen
  - Añada (año de cosecha)
  - Varietal(es) / uva(s)
  - Tipo (tinto, blanco, rosado, espumoso, dulce, fortificado)
  - Porcentaje de alcohol
  - Presentación (750ml, magnum, media botella, etc.)
  - Temperatura de servicio sugerida
  - Precio de costo y precio de venta
  - Precio de mayoreo (si aplica)
  - Stock actual y stock mínimo

**Quesos:**
  - Nombre, origen, tipo de leche (vaca, cabra, oveja, mixto)
  - Tipo de corteza y maduración
  - Familia (fresco, semicurado, curado, azul, etc.)
  - Precio por kg / por pieza
  - Unidad de venta (pieza, gramo)
  - Proveedor

**Charcutería:**
  - Nombre, tipo (jamón, salami, chorizo, etc.)
  - Origen, ingredientes principales
  - Precio por kg
  - Proveedor

- Gestión de **imágenes** de producto
- Campo de descripción extendida (para uso en pantalla de cliente o carta digital)
- Código de barras y/o código interno
- Proveedor asociado y precio de costo actualizable

---

### 2.3 Inventario

- Registro de entradas de mercancía (recepción de pedidos)
- Ajustes de inventario con motivo (merma, robo, cortesía, error)
- Alerta de stock mínimo configurable por producto
- Historial de movimientos por producto
- Conteo físico de inventario (toma de inventario con diferencias)
- Reporte de inventario valorizado (a costo y a precio de venta)
- Control de **lotes** para productos con caducidad (quesos, charcutería)

---

### 2.4 Proveedores y Compras

- Catálogo de proveedores (razón social, RFC, contacto, condiciones de pago)
- Órdenes de compra (creación, envío, recepción parcial o total)
- Registro de facturas de compra
- Historial de compras por proveedor
- Alerta de productos bajo mínimo para sugerir reabasto

---

### 2.5 Clientes

- Base de datos de clientes (nombre, teléfono, correo, RFC para facturación)
- Historial de compras por cliente
- Programa de lealtad / puntos (opcional, configurable)
- Notas de preferencias del cliente (ej. "prefiere blancos", "alérgico a lácteos de vaca")
- Envío de comunicaciones: cumpleaños, novedades, promociones

---

### 2.6 Reportes y Estadísticas

- Corte de caja diario (por turno y global)
- Ventas por día, semana, mes, rango de fechas
- Ventas por categoría y por producto
- Ventas por método de pago
- Productos más vendidos
- Productos sin movimiento
- Margen de ganancia por producto y por categoría
- Reporte de descuentos aplicados (con usuario que los autorizó)
- Reporte de devoluciones y cancelaciones
- Exportación a Excel / PDF

---

### 2.7 Usuarios y Permisos

- Roles configurables:
  - **Administrador**: acceso total, incluyendo reportes, configuración y descuentos
  - **Cajero**: acceso a POS y consulta básica de inventario
  - **Supervisor**: acceso a POS, reportes de turno, autorización de descuentos
  - **Almacenista**: acceso a inventario y compras, sin acceso a POS
- Inicio de sesión por PIN numérico o contraseña
- Bitácora de acciones por usuario (quién hizo qué y cuándo)
- Apertura y cierre de caja por usuario

---

### 2.8 Configuración General

- Datos del negocio (razón social, RFC, dirección, logo)
- Configuración de impuestos (IVA al 16%, exenciones por categoría)
- Configuración de métodos de pago habilitados
- Configuración de impresora de tickets
- Integración con PAC para facturación electrónica (CFDI 4.0)
- Manejo de múltiples listas de precios (mostrador, mayoreo, especial)
- Horarios de operación

---

## 3. Integraciones Deseadas

| Sistema | Descripción |
|---|---|
| Terminal bancaria | Cobro con tarjeta (BBVA, Clip, Getnet, etc.) |
| Báscula | Para peso variable en quesos y charcutería |
| Impresora térmica | Tickets de venta |
| PAC / SAT | Facturación electrónica CFDI 4.0 |
| WhatsApp / correo | Envío de ticket digital |

---

## 4. Requerimientos Técnicos

- **Plataforma:** Aplicación web accesible desde cualquier navegador (Chrome, Safari) + versión offline o instalable como PWA
- **Dispositivos:** Compatible con tablet (iPad o Android 10"+), PC de escritorio y laptop
- **Conexión:** Funcional en red local sin internet; sincronización a la nube cuando haya conexión
- **Base de datos:** Almacenamiento en la nube con respaldo automático
- **Acceso remoto:** El administrador debe poder consultar reportes y configuración desde fuera de la tienda
- **Seguridad:** Conexión cifrada (HTTPS), respaldo de datos diario, control de acceso por rol
- **Idioma:** Español (México)
- **Moneda:** Peso mexicano (MXN)

---

## 5. Consideraciones Especiales del Negocio

1. **Productos de peso variable**: Los quesos y la charcutería se cortan al momento. El sistema debe permitir ingresar el peso exacto (en gramos) y calcular el precio automáticamente.

2. **Gestión de añadas**: Los vinos pueden tener múltiples añadas del mismo producto con precios distintos. Cada añada se manejará como un SKU independiente o con un campo de año editable.

3. **Maridaje y recomendaciones**: El sistema debe permitir agregar notas de maridaje o descriptores de cata visibles en la pantalla de venta (para apoyo al vendedor).

4. **Ventas para regalo**: Posibilidad de indicar en el ticket que la compra es para regalo, sin mostrar precios en el ticket de entrega (ticket de regalo).

5. **Restricción de venta de alcohol**: El sistema deberá registrar que se verificó la mayoría de edad del comprador (casilla de confirmación antes de procesar venta con vinos).

6. **Mermas en quesos y charcutería**: El proceso de corte genera merma. El sistema debe tener un campo para registrar mermas por corte al momento de la venta.

---

## 6. Flujo Principal de Venta

```
[Apertura de caja] → [Búsqueda de producto o escaneo] → [Ingreso de cantidad / peso]
→ [Revisión de carrito] → [Selección de método de pago] → [Cobro] → [Ticket]
→ [¿Requiere factura?] → [Datos fiscales] → [Emisión CFDI]
```

---

## 7. Criterios de Aceptación

El sistema se considerará listo para operar cuando:

- [ ] Se puede registrar una venta completa en menos de 60 segundos
- [ ] Los tickets incluyen todos los datos requeridos por el SAT
- [ ] El inventario se actualiza automáticamente después de cada venta
- [ ] El corte de caja cuadra con los movimientos del turno
- [ ] El administrador puede consultar reportes del día desde su celular
- [ ] La aplicación funciona sin internet (modo offline) y sincroniza al reconectarse
- [ ] Se pueden registrar productos de peso variable con cálculo automático de precio

---

## 8. Entregables Esperados del Proveedor

1. Sistema instalado y configurado en el hardware de la tienda
2. Catálogo de productos cargado (el negocio proporcionará la lista en Excel)
3. Capacitación al personal (mínimo 4 horas)
4. Manual de usuario en español
5. Soporte técnico por al menos 3 meses post-lanzamiento
6. Código fuente o acceso a exportación de datos (para evitar dependencia total del proveedor)

---

*Documento generado como base de especificación. Sujeto a revisión y ajustes por parte del solicitante.*
