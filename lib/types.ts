export interface Option {
  id: string;
  label: string;
  delta: number;
}

export interface Product {
  slug: string;
  name: string;
  tag: string;
  image: string;
  basePrice: number;
  colors: Option[];
  memory: Option[];
  storage: Option[];
  specs: ProductSpecs;
}

export interface ProductSpecs {
  weight: string;
  battery: string;
  processor: string;
  display: string;
}

export interface ProductSelection {
  colorId?: string;
  memoryId?: string;
  storageId?: string;
}
