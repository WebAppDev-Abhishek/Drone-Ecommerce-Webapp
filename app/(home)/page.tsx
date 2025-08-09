import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Image from 'next/image';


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
                Custumisable Modification as per requirement.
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
        <Tabs defaultValue="drone" className="w-[400px]">
         <TabsList>
          <TabsTrigger value="Drones" className="text-md">Drones</TabsTrigger>
          <TabsTrigger value="Accessories" className="text-md">Accessories</TabsTrigger>
          </TabsList>
          <TabsContent value="Drones">Drone list</TabsContent>
          <TabsContent value="Accessories">Accessories list</TabsContent>
        </Tabs>
      </div>
    </section>
    </>
  );

}

//