# Conciliación de pagos · Payment reconciliation

¿Una orden de RD$850.00 queda conciliada con un recibo de RD$849.99? En esta demostración la diferencia de un centavo basta para enviarla a revisión. Las órdenes y los recibos son ficticios. El ejemplo es independiente de cualquier empleador y no realiza transacciones.

**Node.js 20+** · Desde esta carpeta, sin instalar dependencias ni configurar cuentas.

```sh
node demo.mjs
node --test reconcile.test.mjs
```

| Referencia | Orden (RD$) | Recibos (RD$) | Resultado |
|---|---:|---:|---|
| A01 | 1,250.00 | 1,250.00 | `matched` |
| A02 | 850.00 | 849.99 | `amount_mismatch` |
| A03 | 310.00 | — | `missing_receipt` |
| A04 | 550.00 | 550.00 + 550.00 | `ambiguous` |
| A05 | — | 900.00 | `unknown_order` |

[Entradas](./demo.mjs) · [Algoritmo](./reconcile.mjs) · [Pruebas](./reconcile.test.mjs)

**Reglas.** Se comparan referencias exactas y cantidades enteras en centavos de peso dominicano. Si una referencia se repite en cualquiera de los dos archivos, el resultado conserva todos los importes y pide revisión. Una repetición puede ser un error de importación. Por sí sola no demuestra que haya dos cargos.

**English.** Run the two commands above from this folder. Each order should have one receipt in the same currency. The example prints integer centavos, while the table shows pesos. Try changing A02 to 85000 in the receipts and rerun the demo. Only A02 should change to `matched`. This offline exercise does not handle partial payments, refunds, fees or currency conversion.

[Perfil en español](../../README.md) · [English profile](../../README.en.md)
