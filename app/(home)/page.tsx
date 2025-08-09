import { Button } from "@/components/ui/button";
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
    </>
  );

}

//