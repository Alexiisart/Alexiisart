# One quote, one packing list

A warehouse needs the quantities to pack. The sales team needs the balance left to ship. This small API calculates both from the same quote and flags products that need a customs code.

![Quote Q-104 shows 18 units quoted, 10 packed, 8 left and one missing customs code.](./packing.svg)

[View the sample quote](./example.json) · [See the result](./result.json) · [Read the tests](./preview.test.mjs)

### How the example works

- **BOX-S** has 12 units on the quote. Pack 8 and 4 remain. The code keeps its leading zero.
- **BOX-L** has 6 units on the quote. Pack 2 and 4 remain. The missing code goes to review.
- The output only includes packing information. Prices and internal notes stay out of the list.
- Each dispatch references a quote line by ID, so the same product can appear twice. Duplicate dispatch lines, unknown IDs and quantities above the balance are rejected.

### Run locally

Use Node.js 24.2+ with no external dependencies. From this folder, run the following commands.

```sh
node preview.mjs
node --test preview.test.mjs
node preview.mjs --serve
```

While the local server is running, send the sample from a second terminal.

```sh
curl --json @example.json http://127.0.0.1:8080/preview
```

### Scope

This standalone example uses fictional data. The input adapts fields found in [Dolibarr 24.0.3 proposal lines](https://github.com/Dolibarr/dolibarr/blob/24.0.3/htdocs/comm/propal/class/propal.class.php#L2063-L2068). A live integration would need to load the quote and account for prior shipments. The example handles one dispatch in whole units, stores nothing and leaves customs classification and validation to the document owner.
