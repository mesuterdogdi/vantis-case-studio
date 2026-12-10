# VANTIS Case Studio

This project was built with codex and stuff bruh

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```

### Inventory

The counts in `src/lib/catalog.ts` are starting quantities. New storefront Checkout Sessions store order quantities by case, model and color. Product pages and checkout subtract paid quantities using the existing Stripe secret key, which must allow Checkout Session reads and writes. Orders from before this change are not deducted; reconcile them in the starting counts. To restock a variant (including a returned item), increase its starting quantity. A refund does not by itself put an item back into stock.

Stock is checked when checkout opens. Open checkout sessions do not reserve inventory.
