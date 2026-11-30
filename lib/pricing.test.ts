import { describe, expect, it } from "vitest";
import { calculateTotal, formatINR } from "./pricing";
import { PRODUCTS } from "./products";
import products from "../data/products.json";
import type { Product } from "./types";

const catalog = products as Product[];
const air13 = catalog.find((p) => p.slug === "air-13");
const pro14 = catalog.find((p) => p.slug === "pro-14");
const studio16 = catalog.find((p) => p.slug === "studio-16");

if (!air13 || !pro14 || !studio16) {
  throw new Error("products.json is missing expected products");
}

describe("calculateTotal", () => {
  it("returns the base price when nothing is selected", () => {
    expect(calculateTotal(pro14, {})).toBe(149900);
  });

  it("adds memory and storage deltas (Pro 14, 32GB + 1TB)", () => {
    expect(
      calculateTotal(pro14, { memoryId: "32", storageId: "1024" }),
    ).toBe(167900);
  });

  it("adds the color delta when a color is selected", () => {
    expect(
      calculateTotal(air13, { colorId: "silver", memoryId: "16" }),
    ).toBe(109900);
  });

  it("handles the Studio 16 default configuration", () => {
    expect(
      calculateTotal(studio16, {
        colorId: "graphite",
        memoryId: "32",
        storageId: "1024",
      }),
    ).toBe(219900);
  });

  it("handles the Studio 16 maxed configuration", () => {
    expect(
      calculateTotal(studio16, { memoryId: "64", storageId: "2048" }),
    ).toBe(259900);
  });
});

describe("formatINR", () => {
  it("formats amounts in Indian numbering style", () => {
    expect(formatINR(149900)).toBe("₹1,49,900");
  });

  it("formats amounts under one lakh", () => {
    expect(formatINR(99900)).toBe("₹99,900");
  });

  it("omits fractional digits", () => {
    expect(formatINR(167900.5)).toBe("₹1,67,901");
  });
});

describe("PRODUCTS configurator tiers", () => {
  it("provides 16GB/32GB/64GB memory and 512GB/1TB/2TB storage for every model", () => {
    for (const product of PRODUCTS) {
      expect(product.memory.map((m) => m.id)).toEqual(["16", "32", "64"]);
      expect(product.storage.map((s) => s.id)).toEqual(["512", "1024", "2048"]);
    }
  });

  it("computes live INR total for Pro 14 32GB + 1TB", () => {
    const pro14Ui = PRODUCTS.find((p) => p.slug === "pro-14");
    expect(pro14Ui).toBeDefined();
    if (!pro14Ui) return;
    const total = calculateTotal(pro14Ui, { memoryId: "32", storageId: "1024" });
    expect(formatINR(total)).toBe("₹1,79,900");
  });
});
