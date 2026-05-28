import { products } from "@/data/products";
import { Metadata } from "next";
import ProductDetailClient from "./ProductDetailClient";

export function generateStaticParams() {
  return products.map((product) => ({
    slug: product.slug,
  }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const slug = params.slug;
  const product = products.find((entry) => entry.slug === slug || entry.id === slug);

  if (!product) {
    return {
      title: "Product Not Found | Hineet Tech",
    };
  }

  return {
    title: `${product.name} | Hineet Tech`,
    description: product.shortDescription,
    openGraph: {
      title: `${product.name} | Hineet Tech`,
      description: product.shortDescription,
      images: [
        {
          url: product.imageUrl || "",
          width: 1200,
          height: 630,
          alt: product.name,
        },
      ],
    },
  };
}

export default function ProductPage() {
  return <ProductDetailClient />;
}
