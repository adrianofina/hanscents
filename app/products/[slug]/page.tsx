import { notFound } from "next/navigation";
import { products } from "@/lib/data/products";
import { ProductDetailClient } from "./ProductDetailClient";

interface Params {
  slug: string;
}

export default function ProductPage({ params }: { params: Params }) {
  const product = products.find((p) => p.slug === params.slug);

  if (!product) {
    notFound();
  }

  return <ProductDetailClient product={product} />;
}

