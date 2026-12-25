# Music shop

An invented store for webshop demos. Makers, models, prices and customers are made up, e-mail is
under `example.test`, and prices are in DKK for `da`, SEK for `sv` and EUR for `en`.

## Products

Categories: `guitar`, `bass`, `drums`, `synth`, `amp`, `pedal`, `pa`, `microphone`, `accessory`.

```ts
faker.shop.product({ category: "pedal" });
faker.shop.products(12);
faker.shop.review();
```

<Try method="shop.product" />

## Orders and returns

```ts
const order = faker.shop.order();
faker.shop.returnRequest(order);
```

<Try method="shop.order" />
