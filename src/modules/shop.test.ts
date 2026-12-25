import { describe, expect, test } from "bun:test";
import { SHOP_CATEGORIES, shopModels } from "../locales/shop.js";
import { createRockstarFaker } from "../index.js";

const faker = (seed = 42, locale: "da" | "en" | "sv" = "en") => createRockstarFaker({ seed, locale, refDate: "2026-01-01" });

describe("shop", () => {
  test("products have consistent stock, sale price and rating", () => {
    const { shop } = faker();
    for (const product of shop.products(200)) {
      const { status, quantity } = product.stock;
      expect(quantity === 0).toBe(status === "backorder" || status === "sold_out");
      if (product.listPrice !== null) expect(product.price).toBeLessThan(product.listPrice);
      expect(product.rating === null).toBe(product.reviewCount === 0);
      expect(Number.isInteger(product.price)).toBe(true);
      expect(shopModels[product.category].map((p) => `${p.brand} ${p.model}`)).toContain(product.name);
    }
  });

  test("every category can be asked for, and prices follow the currency", () => {
    for (const category of SHOP_CATEGORIES) {
      const euro = faker(3, "en").shop.product({ category });
      const krone = faker(3, "da").shop.product({ category });
      expect(euro.category).toBe(category);
      expect([euro.currency, krone.currency, faker(3, "sv").shop.product().currency]).toEqual(["EUR", "DKK", "SEK"]);
      expect(euro.price).toBeLessThanOrEqual(Math.max(...shopModels[category].map((p) => p.price)) * 1.08);
      expect(krone.price).toBeGreaterThan(euro.price);
    }
    expect(() => faker().shop.product({ category: "triangle" as "pa" })).toThrow("unknown category");
  });

  test("orders add up and returns point at a line of the order", () => {
    const { shop } = faker(9, "sv");
    for (let i = 0; i < 200; i++) {
      const order = shop.order();
      expect(order.subtotal).toBe(order.lines.reduce((sum, line) => sum + line.quantity * line.unitPrice, 0));
      expect(order.total).toBe(order.subtotal + order.shipping);
      expect(order.customer.email).toMatch(/^[a-z0-9.]+@example\.test$/);
      expect(order.placedAt <= "2026-01-01").toBe(true);
      const request = shop.returnRequest(order);
      expect(request.orderId).toBe(order.orderId);
      expect(order.lines.map((line) => line.sku)).toContain(request.sku);
    }
  });

  test("a review belongs to its product", () => {
    const { shop } = faker();
    const review = shop.review({ sku: "amp-1", name: "Halvtone $& Elevenator" });
    expect(review.sku).toBe("amp-1");
    expect(review.text).toContain("Halvtone $& Elevenator");
  });
});
