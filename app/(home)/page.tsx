import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Image from 'next/image';
import ProductCard from "./components/ProductCard";


interface Product {
  id: string;
  name: string;
  description: string;
  image: string;
  price: number;
}

const products: Product[] = [
  {
    id: '1',
    name: 'MLT-Q-01',
    description: 'This is a Drone',
    image: '/D1.png',
    price: 99000,
  },
  {
    id: '2',
    name: 'MLT-Q-02',
    description: 'This is a Drone',
    image: '/D1.png',
    price: 99000,
  },
  {
    id: '3',
    name: 'MLT-Q-03',
    description: 'This is a Drone',
    image: '/D1.png',
    price: 99000,
  },
  {
    id: '4',
    name: 'MLT-Q-04',
    description: 'This is a Drone',
    image: '/D1.png',
    price: 99000,
  },
  {
    id: '5',
    name: 'MLT-Q-05',
    description: 'This is a Drone',
    image: '/D1.png',
    price: 99000,
  },
  {
    id: '6',
    name: 'MLT-Q-06',
    description: 'This is a Drone',
    image: '/D1.png',
    price: 99000,
  },
  {
    id: '7',
    name: 'MLT-Q-07',
    description: 'This is a Drone',
    image: '/D1.png',
    price: 99000,
  },
];


export default function Home() {
  return (
    <>
      <section className="bg-white">
        <div className="flex container mx-auto items-center justify-between py-8 px-4">
          <div>
            <h1 className="text-6xl font-black font-sans leading">
              High Speed Drone <br/>
              <span className="text-primary">Max 360kmph</span>
            </h1>
            <p className="text-2xl mt-2 max-w-lg leading-sung">
              Customizable Modification as per requirement.
            </p>
            <Button className="mt-4 text-lg rounded-full py-7 px-6 font-bold">
              Get your Drone now
            </Button>
          </div>
          <div>
            <Image alt="D1" src={"/d1.png"} width={600} height={600} />
          </div>
        </div>
      </section>

      <section>
        <div className="container py-12 mx-auto px-4">
          <Tabs defaultValue="Drones" className="w-full">
            <TabsList>
              <TabsTrigger value="Drones" className="text-md">Drones</TabsTrigger>
              <TabsTrigger value="Accessories" className="text-md">Accessories</TabsTrigger>
            </TabsList>
            <TabsContent value="Drones">
              <div className="grid grid-cols-4 gap-6 mt-6">
                {products.map((product) => (
                  <ProductCard product={product} key={product.id} />
                ))}
              </div>
            </TabsContent>
            <TabsContent value="Accessories">
              <div className="grid grid-cols-4 gap-6 mt-6">
                {products.map((product) => (
                  <ProductCard product={product} key={product.id} />
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>
    </>
  );
}