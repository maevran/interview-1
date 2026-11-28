## Etapa 1: Modelo de datos

**Contexto.** Tiendas Quilla es una cadena ficticia de supermercados en Lima. Sus órdenes de compra llegan de dos sistemas distintos, y necesitamos un único modelo de datos que represente su negocio.

**Tu tarea.** Diseñar el modelo de datos en `src/model/schema.ts`: un esquema de Zod por entidad, cada uno exportado junto con su tipo inferido, usando los helpers que ya están en el archivo.

Al terminar, usaremos un modelo de referencia en la siguiente etapa, para que todos los candidatos partan del mismo punto.

**Tiempo: 15 minutos.**
1. **Lectura (3 min, sin IA):** el negocio, las preguntas y los datos de ejemplo.
2. **Construcción (10 min, con IA):** escribe el modelo.
3. **Explicación (2 min):** te preguntaremos por alguna de tus decisiones.

**Reglas**
- Modela el **negocio**, no el formato de ninguno de los dos sistemas. En la siguiente etapa se cargarán ambos sistemas en el modelo.
- Referencia otras entidades por su id, con `ref()`.
- Toda la operación ocurre en Lima (America/Lima).

**El negocio**
- **Locales:** dos tiendas (Miraflores `TDA-MIR`, San Isidro `TDA-SIS`) y un almacén (Lurín `ALM-LUR`).
- **Productos:** cada uno tiene un código, como `LEC-1L`. Los proveedores venden en cajas cerradas (`LEC-1L` en cajas de 12, `YOG-500` en cajas de 6). Las tiendas venden unidades, y el stock se cuenta en unidades.
- **Proveedores:** empresas identificadas por su RUC. Cada una tiene una o más personas de contacto que confirman pedidos y fechas por WhatsApp o correo. Los contactos cambian con el tiempo.
- **Órdenes de compra:** cada orden es para un proveedor, se entrega en un local (tienda o almacén) y puede incluir varios productos, cada uno con su cantidad. Tiene un día de entrega esperado y está abierta hasta que se recibe o se cancela.
- **Stock:** cada local tiene su propio stock de cada producto y un mínimo por producto (stock de seguridad). Debajo de ese mínimo, el local tiene faltante. Lo que sobra puede enviarse a otro local.
- **Sistemas:** el WMS (API en JSON) y el ERP (exportación CSV nocturna, digitada por el equipo de compras). Ambos describen las mismas órdenes, cada uno a su manera.

**Tu modelo debe permitir responder** (no necesitas escribir las consultas):
1. ¿Qué llegará a una tienda antes de un día dado, y de qué proveedores?
2. ¿Qué productos están por debajo de su stock de seguridad en un local?
3. ¿Qué locales tienen suficiente excedente de un producto para cubrir el faltante de otro?
4. ¿A quién contactamos en un proveedor sobre una orden específica?

Los datos de ejemplo de ambos sistemas están en `data/samples/`.
