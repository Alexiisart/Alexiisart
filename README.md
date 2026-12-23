![Pedro Alexis Guillen Lar · Senior Full-Stack Engineer & Designer · Dominican Republic](./assets/harbor.svg)

[English](https://github.com/Alexiisart/Alexiisart/blob/main/README.en.md) &nbsp; · &nbsp; [Aduanas](https://github.com/Alexiisart#user-content-aduanas) &nbsp; · &nbsp; [Muestras y proyectos](https://github.com/Alexiisart#user-content-muestras-y-proyectos) &nbsp; · &nbsp; [Seguros Reservas](https://github.com/Alexiisart#user-content-seguros-reservas) &nbsp; · &nbsp; [Behance](https://www.behance.net/alexiisguillen1) &nbsp; · &nbsp; [LinkedIn](https://www.linkedin.com/in/alexiisart/)

Soy **Pedro Alexis Guillen Lar**, desarrollador full stack, diseñador y fundador de **OpenIIS**. Llevo más de siete años trabajando en software. Me interesa especialmente lo que ocurre entre una pantalla y otra, desde que alguien pide una cotización hasta que recibe una póliza o confirma un pago.

**[Cuéntame tu proyecto ↗](mailto:pguillenlar@gmail.com?subject=Proyecto%20con%20Pedro%20Alexis&body=Hola%2C%20Pedro.%0A%0A%C2%BFQu%C3%A9%20necesitamos%20resolver%3F%0A%0A%C2%BFQu%C3%A9%20deber%C3%ADa%20poder%20hacer%20el%20usuario%3F%0A%0AFecha%20objetivo%20y%20presupuesto%20aproximado%20%28si%20los%20hay%29%0A)** &nbsp; · &nbsp; [pguillenlar@gmail.com](mailto:pguillenlar@gmail.com) &nbsp; · &nbsp; República Dominicana · UTC−4

## Aduanas

En la **Dirección General de Aduanas de la República Dominicana (DGA)** participé en dos proyectos que conectan servicios públicos y tecnología.

- **ALDO, asistente virtual.** Participé en el desarrollo del asistente disponible en la [web de Aduanas](https://www.aduanas.gob.do/) y en su canal oficial de WhatsApp.
- **APIs de pago.** Contribuí al desarrollo de las interfaces que permiten integrar pagos en los servicios de Aduanas.

El código institucional es privado. Para mostrar cómo abordo un problema de pagos, preparé una [demo independiente de conciliación](https://github.com/Alexiisart/Alexiisart/tree/main/examples/payment-reconciliation) con datos ficticios.

## Muestras y proyectos

### [De cotización a lista de empaque](https://github.com/Alexiisart/Alexiisart/tree/main/examples/quote-to-packing)

Una línea de la cotización pide 12 unidades y el almacén empaca 8. La API calcula las 4 pendientes, señala qué artículos requieren un código aduanero y genera una lista sin precios para el almacén.

[![Ejemplo de despacho. De 18 unidades cotizadas en total, 10 se empacan y quedan 8 pendientes.](./examples/quote-to-packing/packing.svg)](https://github.com/Alexiisart/Alexiisart/tree/main/examples/quote-to-packing)

[Ejecutar la API](https://github.com/Alexiisart/Alexiisart/tree/main/examples/quote-to-packing#run-locally) · [Ver el resultado JSON](https://github.com/Alexiisart/Alexiisart/blob/main/examples/quote-to-packing/result.json) · [Leer las pruebas](https://github.com/Alexiisart/Alexiisart/blob/main/examples/quote-to-packing/preview.test.mjs)

### [Conciliación de pagos](https://github.com/Alexiisart/Alexiisart/tree/main/examples/payment-reconciliation)

¿Un recibo de RD$849.99 corresponde a una orden de RD$850.00? El ejemplo detecta la diferencia de un centavo y separa recibos faltantes, órdenes desconocidas y referencias repetidas. Puedes cambiar los importes y ejecutar las seis pruebas sin conectar una cuenta.

[Probar con datos ficticios](https://github.com/Alexiisart/Alexiisart/blob/main/examples/payment-reconciliation/demo.mjs) · [Revisar el algoritmo](https://github.com/Alexiisart/Alexiisart/blob/main/examples/payment-reconciliation/reconcile.mjs) · [Ver las pruebas](https://github.com/Alexiisart/Alexiisart/blob/main/examples/payment-reconciliation/reconcile.test.mjs)

### [Niebla Alta · De la cabaña a la reserva](https://github.com/Alexiisart/Alexiisart/blob/main/examples/reservas/cabana.svg)

Una familia de cuatro busca alojamiento en Constanza. Diseñé una ficha que responde de un vistazo si caben todos y cuánto pagarían por dos noches, impuestos incluidos. La marca y las tarifas son ficticias.

[![Vista de la ficha de Niebla Alta con capacidad, fechas y total de la reserva.](./examples/reservas/cabana.svg)](https://github.com/Alexiisart/Alexiisart/blob/main/examples/reservas/cabana.svg)

### Productos y datos

| Proyecto | Qué puedes probar |
| --- | --- |
| **[OpenIIS UI](https://ui.openiis.org/)** | Explora 25 componentes Angular con importaciones individuales. Revisa el [selector con búsqueda](https://github.com/Alexiisart/openiis-ui/blob/master/projects/openiis/src/lib/dropdowns/searchable-dropdown.component.ts) y la [API pública](https://github.com/Alexiisart/openiis-ui/blob/master/projects/openiis/src/public-api.ts). |
| **[Checkliist](https://checkliist.openiis.org/)** | Crea una lista, arrastra una subtarea y recarga. La interfaz Angular conserva los cambios localmente y exporta a PDF o texto. [Código](https://github.com/Alexiisart/checklist) |
| **[El lago Powell en dos cifras](https://github.com/Alexiisart/Alexiisart/tree/main/examples/lake-powell)** | Compara la pérdida de capacidad y la de superficie a la misma elevación. El [gráfico](https://github.com/Alexiisart/Alexiisart/blob/main/examples/lake-powell/capacity.svg) y los cálculos usan datos del Servicio Geológico de EE. UU. |

## Seguros Reservas

Lideré el desarrollo de interfaces en Angular, revisé código y colaboré con el equipo de backend y bases de datos.

| Producto | Mi participación |
| --- | --- |
| [Cotizador de viajes](https://viajes.segurosreservas.com/) | Diseñé la interfaz y desarrollé gran parte del flujo de cotización y compra, con componentes reutilizables e integración de APIs. |
| [Cotizador de vehículos](https://app.segurosreservas.com/VehiclesQuoter/#/select-vehicle) | Diseñé la experiencia y desarrollé buena parte de la interfaz para elegir un vehículo y comparar primas. |
| [Portal de intermediarios](https://app.segurosreservas.com/Intermediarios/#/iniciar-sesion) · Requiere acceso | Implementé formularios para gestionar clientes, pólizas y cotizaciones. |
| Seguros Reservas UI | Desarrollé componentes y servicios compartidos. |
| Enlaces de pago | Participé en la interfaz de los enlaces de cobro. |
| Inicio de sesión único (SSO) | Diseñé la experiencia de acceso al portal. |

## Diseño y desarrollo

En el **Instituto Dominicano de las Telecomunicaciones (INDOTEL)** trabajé en diseño gráfico y desarrollo web. [Ver mi portafolio visual en Behance ↗](https://www.behance.net/alexiisguillen1)

- **Interfaces** · Angular, React, TypeScript, RxJS, Figma y Adobe.
- **Servicios y datos** · NestJS, C#, .NET, PostgreSQL y Firebase.
- **Entrega** · Git, GitHub, Azure DevOps y Postman.

---

**[Solicitar una propuesta](mailto:pguillenlar@gmail.com?subject=Proyecto%20con%20Pedro%20Alexis&body=Hola%2C%20Pedro.%0A%0A%C2%BFQu%C3%A9%20necesitamos%20resolver%3F%0A%0A%C2%BFQu%C3%A9%20deber%C3%ADa%20poder%20hacer%20el%20usuario%3F%0A%0AFecha%20objetivo%20y%20presupuesto%20aproximado%20%28si%20los%20hay%29%0A)** · Cuéntame qué tarea quieres simplificar y qué resultado necesitas. Puedo proponerte un primer entregable con precio y plazo.
