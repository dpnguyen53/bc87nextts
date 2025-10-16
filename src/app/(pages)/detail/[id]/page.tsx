import { fetchProductById } from "@/server/actions/productApi";
import Image from "next/image";

export async function generateMetadata({ params }: any) {
  const prodDetail = await fetchProductById(params.id);

  return {
    title: `${prodDetail.name} - Product Detail`,
    description: prodDetail.description,
    openGraph: {
      title: prodDetail.name,
      description: prodDetail.description,
      url: `https://yourwebsite.com/products/${params.id}`,
      images: [
        {
          url: prodDetail.image,
          width: 500,
          height: 500,
          alt: prodDetail.alias,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: prodDetail.name,
      description: prodDetail.description,
      images: [prodDetail.image],
    },
  };
}

export default async function Detail({ params }: any) {
  const { id } = params;

  const product = await fetchProductById(id);

  return (
    <div>
      <h2>Name: {product.name}</h2>
      <Image src={product.image} alt={product.name} width={500} height={500} />
    </div>
  );
}
