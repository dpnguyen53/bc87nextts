"use client";

import Image from "next/image";
import { useState, useEffect } from "react";

type Shoes = {
  id: number;
  name: string;
  sizes: number[];
  alias: string;
  price: number;
  description: string;
  size: string;
  shortDescription: string;
  quantity: number;
  deleted: boolean;
  categories: string;
  relatedProducts: string;
  feature: boolean;
  image: string;
  imgLinks: string;
};

type Props = {
  shoes: Shoes;
};

const ShoesComponent = ({ shoes }: Props) => {
  return (
    <div className="max-w-sm bg-white border border-gray-200 rounded-lg shadow-sm dark:bg-gray-800 dark:border-gray-700">
      <a href="#">
        <Image
          className="rounded-t-lg"
          src={shoes.image}
          alt={shoes.name}
          width={400}
          height={200}
        />
      </a>
      <div className="p-5">
        <a href="#">
          <h5 className="mb-2 text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
            {shoes.name}
          </h5>
        </a>
      </div>
    </div>
  );
};

export default function Home() {
  const [data, setData] = useState<Shoes[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(
          "https://apistore.cybersoft.edu.vn/api/Product"
        );
        const result = await response.json();
        setData(result.content);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };
    fetchData();
  }, []);

  const renderShoes = () => {
    return data.map((shoe) => <ShoesComponent key={shoe.id} shoes={shoe} />);
  };

  return (
    <div className="container mx-auto grid grid-cols-3 gap-5">
      {renderShoes()}
    </div>
  );
}
