import ProductDetails from '@/components/shared/ProductDetails';

type PageProps = {
  params: Promise<{
    mainCategorySlug: string;
    id: string;
  }>;
};

export default async function Page({ params }: PageProps) {
  const { id } = await params;
  return <ProductDetails slug={id} />;
}
