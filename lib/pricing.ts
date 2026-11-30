import type { Option, Product, ProductSelection } from "./types";

function findDelta(options: Option[], id: string | undefined): number {
  if (id === undefined) {
    return 0;
  }
  const option = options.find((item) => item.id === id);
  return option ? option.delta : 0;
}

export function calculateTotal(
  product: Product,
  selection: ProductSelection,
): number {
  const total =
    product.basePrice +
    findDelta(product.colors, selection.colorId) +
    findDelta(product.memory, selection.memoryId) +
    findDelta(product.storage, selection.storageId);
  return total;
}

export function formatINR(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}
