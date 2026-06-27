import { Product } from './types';
import mockData from './mock-products.json';

let productsCache: Product[] | null = null;

export async function getProducts(): Promise<Product[]> {
  if (productsCache) return productsCache;
  
  // Load from static JSON import
  productsCache = mockData.products || [];
  return productsCache;
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  const products = await getProducts();
  return products.find(p => p.slug === slug) || null;
}

export async function getProductsByCategory(category: string): Promise<Product[]> {
  const products = await getProducts();
  return products.filter(p => p.category === category);
}

export async function getProductsByBrand(brand: string): Promise<Product[]> {
  const products = await getProducts();
  return products.filter(p => p.brand === brand);
}

export async function searchProducts(query: string): Promise<Product[]> {
  const products = await getProducts();
  const lowerQuery = query.toLowerCase();

  return products.filter(p =>
    p.name.toLowerCase().includes(lowerQuery) ||
    p.brand.toLowerCase().includes(lowerQuery) ||
    p.notes.some(n => n.toLowerCase().includes(lowerQuery))
  );
}

export async function getCategories(): Promise<string[]> {
  const products = await getProducts();
  return [...new Set(products.map(p => p.category))];
}

export async function getBrands(): Promise<string[]> {
  const products = await getProducts();
  return [...new Set(products.map(p => p.brand))].sort();
}

export async function getFeaturedProducts(limit: number = 6): Promise<Product[]> {
  const products = await getProducts();
  return products.slice(0, limit);
}

export async function getRelatedProducts(productId: string, limit: number = 4): Promise<Product[]> {
  const products = await getProducts();
  const product = products.find(p => p.id === productId);

  if (!product) return [];

  return products
    .filter(
      p => p.id !== productId && (p.category === product.category || p.brand === product.brand)
    )
    .slice(0, limit);
}
