import { Metadata } from "next";
import { ProductGrid } from "@/components/products/product-grid";
import { RelatedProducts } from "@/components/products/related-products";
import { ProductHero } from "@/components/products/product-hero";

const allowedCategories = ["jewelry", "default", "handicrafts"] as const;
type Category = (typeof allowedCategories)[number];

function sanitizeCategory(category: string): Category {
  return allowedCategories.includes(category as Category) ? (category as Category) : "default";
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}): Promise<Metadata> {
  const { category: rawCategory } = await params;
  const category = sanitizeCategory(rawCategory);
  const capitalized = category.charAt(0).toUpperCase() + category.slice(1);
  return {
    title: `KalaKriti | ${capitalized}`,
    description: `Explore our curated collection of ${category} on KalaKriti.`,
  };
}

export default async function ProductCategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category: rawCategory } = await params;
  const category = sanitizeCategory(rawCategory);

  return (
    <div className="min-h-screen">
      <ProductHero category={category} />
      <div className="container mx-auto px-4 py-16">
        <ProductGrid category={category} />
        <RelatedProducts category={category} />
      </div>
    </div>
  );
}

export async function generateStaticParams() {
  return [
    { category: "textiles" },
    { category: "handicrafts" },
    { category: "jewelry" },
    { category: "home-decor" },
    { category: "food" },
  ];
}
