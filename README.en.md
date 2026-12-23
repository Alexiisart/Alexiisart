![Pedro Alexis Guillen Lar · Senior Full-Stack Engineer & Designer · Dominican Republic](./assets/harbor.svg)

[Español](https://github.com/Alexiisart) &nbsp; · &nbsp; [Customs](https://github.com/Alexiisart/Alexiisart/blob/main/README.en.md#user-content-customs) &nbsp; · &nbsp; [Demos and projects](https://github.com/Alexiisart/Alexiisart/blob/main/README.en.md#user-content-demos-and-projects) &nbsp; · &nbsp; [Seguros Reservas](https://github.com/Alexiisart/Alexiisart/blob/main/README.en.md#user-content-seguros-reservas) &nbsp; · &nbsp; [Behance](https://www.behance.net/alexiisguillen1) &nbsp; · &nbsp; [LinkedIn](https://www.linkedin.com/in/alexiisart/)

I’m **Pedro Alexis Guillen Lar**, a full-stack developer, designer and founder of **OpenIIS**. I’ve worked in software for over seven years. I’m particularly interested in what happens between screens, from a customer requesting a quote to receiving a policy or confirming a payment.

**[Tell me about your project ↗](mailto:pguillenlar@gmail.com?subject=Project%20inquiry%20for%20Pedro%20Alexis&body=Hi%20Pedro%2C%0A%0AWhat%20problem%20are%20we%20solving%3F%0A%0AWhat%20should%20the%20user%20be%20able%20to%20do%3F%0A%0ATarget%20date%20and%20budget%2C%20if%20known%0A)** &nbsp; · &nbsp; [pguillenlar@gmail.com](mailto:pguillenlar@gmail.com) &nbsp; · &nbsp; Dominican Republic · UTC−4

## Customs

At the **Dominican Republic’s General Directorate of Customs (DGA)**, I contributed to two projects that connect public services and technology.

- **ALDO, virtual assistant.** I helped develop the assistant available on the [Customs website](https://www.aduanas.gob.do/) and its official WhatsApp channel.
- **Payment APIs.** I contributed to the development of APIs for integrating payments into customs services.

The agency’s code is private. To illustrate how I approach a payments problem, I built a [standalone reconciliation demo](https://github.com/Alexiisart/Alexiisart/tree/main/examples/payment-reconciliation) with fictional data.

## Demos and projects

### [From quote to packing list](https://github.com/Alexiisart/Alexiisart/tree/main/examples/quote-to-packing)

One line calls for 12 units and the warehouse packs 8. This API calculates the 4 outstanding units, flags missing customs codes and generates a packing list without prices.

[![Sample dispatch. Of 18 units quoted across all lines, 10 are packed and 8 remain.](./examples/quote-to-packing/packing.svg)](https://github.com/Alexiisart/Alexiisart/tree/main/examples/quote-to-packing)

[Run the API](https://github.com/Alexiisart/Alexiisart/tree/main/examples/quote-to-packing#run-locally) · [JSON output](https://github.com/Alexiisart/Alexiisart/blob/main/examples/quote-to-packing/result.json) · [Read the tests](https://github.com/Alexiisart/Alexiisart/blob/main/examples/quote-to-packing/preview.test.mjs)

### [Payment reconciliation](https://github.com/Alexiisart/Alexiisart/tree/main/examples/payment-reconciliation)

Does a receipt for RD$849.99 match an order for RD$850.00? The demo catches the one-centavo difference and separates missing receipts, unknown orders and repeated references. Change the inputs and run six tests without connecting a payment account.

[Sample data](https://github.com/Alexiisart/Alexiisart/blob/main/examples/payment-reconciliation/demo.mjs) · [Algorithm](https://github.com/Alexiisart/Alexiisart/blob/main/examples/payment-reconciliation/reconcile.mjs) · [Tests](https://github.com/Alexiisart/Alexiisart/blob/main/examples/payment-reconciliation/reconcile.test.mjs)

### [Niebla Alta · From cabin to booking](https://github.com/Alexiisart/Alexiisart/blob/main/examples/reservas/cabana.svg)

A family of four wants to stay in Constanza. I designed a booking card that shows whether everyone fits and what two nights cost including taxes. The brand and rates are fictional.

[![Niebla Alta booking card with capacity, dates and total price.](./examples/reservas/cabana.svg)](https://github.com/Alexiisart/Alexiisart/blob/main/examples/reservas/cabana.svg)

### Products and data

| Project | What to try |
| --- | --- |
| **[OpenIIS UI](https://ui.openiis.org/)** | Explore 25 individually importable Angular components. Inspect the [searchable dropdown](https://github.com/Alexiisart/openiis-ui/blob/master/projects/openiis/src/lib/dropdowns/searchable-dropdown.component.ts) and [public API](https://github.com/Alexiisart/openiis-ui/blob/master/projects/openiis/src/public-api.ts). |
| **[Checkliist](https://checkliist.openiis.org/)** | Create a list, drag a subtask and refresh. The Angular interface saves changes locally and exports to PDF or text. [Source](https://github.com/Alexiisart/checklist) |
| **[Lake Powell in two numbers](https://github.com/Alexiisart/Alexiisart/tree/main/examples/lake-powell)** | Compare the drop in storage capacity with the loss of surface area at the same elevation. The [chart](https://github.com/Alexiisart/Alexiisart/blob/main/examples/lake-powell/capacity.svg) and calculations use USGS data. |

## Seguros Reservas

I led Angular interface development, reviewed code and supported the team with backend and database work.

| Product | My contribution |
| --- | --- |
| [Travel insurance](https://viajes.segurosreservas.com/) | Designed the interface and built much of the quote and purchase flow, including reusable components and API integrations. |
| [Vehicle insurance](https://app.segurosreservas.com/VehiclesQuoter/#/select-vehicle) | Designed the experience and built much of the interface for selecting a vehicle and comparing premiums. |
| [Broker portal](https://app.segurosreservas.com/Intermediarios/#/iniciar-sesion) · Sign-in required | Built forms to manage clients, policies and quotes. |
| Seguros Reservas UI | Developed shared components and services. |
| Payment links | Contributed to the payment link interface. |
| Single sign-on (SSO) | Designed the portal sign-in experience. |

## Design and development

I worked on graphic design and web development at the **Dominican Telecommunications Institute (INDOTEL)**. [View my design portfolio on Behance ↗](https://www.behance.net/alexiisguillen1)

- **Interfaces** · Angular, React, TypeScript, RxJS, Figma and Adobe.
- **Services and data** · NestJS, C#, .NET, PostgreSQL and Firebase.
- **Delivery** · Git, GitHub, Azure DevOps and Postman.

---

**[Request a proposal](mailto:pguillenlar@gmail.com?subject=Project%20inquiry%20for%20Pedro%20Alexis&body=Hi%20Pedro%2C%0A%0AWhat%20problem%20are%20we%20solving%3F%0A%0AWhat%20should%20the%20user%20be%20able%20to%20do%3F%0A%0ATarget%20date%20and%20budget%2C%20if%20known%0A)** · Tell me which task you want to simplify and how you’ll measure success. I can suggest a first deliverable with a price and timeline.
