import Image from 'next/image';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import React from 'react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';

export type Product = {
    id: string;
    name: string;
    description: string;
    image: string;
    price: number;
};

type PropTypes = { product: Product };

const ProductCard = ({ product }: PropTypes) => {
  return (
    <Card className="border-none rounded-xl shadow-xl">
     <CardHeader className='flex items-center justify-center'>
        <Image alt="Drone" width={150} height={150} src={product.image}/>
        </CardHeader>
        <CardContent>
         <h2 className="text-xl font-bold">{product.name}</h2>
         <p className="mt-2">{product.description}</p>
        </CardContent>
        <CardFooter className='flex items-center justify-between mt-4'>
        <p>
            <span>Price</span>
            <span className="font-bold">${product.price}</span>
        </p>

        <Dialog>
          <DialogTrigger className="bg-orange-200 hover:bg-orange-300 text-orange-500 px-6 py-2 rounded-full shadow
        hover:shadow-lg outline-none focus:outline-none ease-linear transition-all duration-150">Add to cart</DialogTrigger>
            <DialogContent className="max-w-3xl p-0">
             <div className='flex items-center'>
                <div className='w-1/3 bg-white rounded p-8 flex items-center justify-center'>
                    <Image 
                        src={'/D1.png'}
                        width={450}
                        height={450}
                        alt={product.name}
                    />
                </div>
                <div className='w-2/3 p-8'>
                <h3 className='text-xl font-bold'>{product.name}</h3>
                <p className='mt-1'>{product.description}</p>
                <div>
                    <h4 className='mt-6'>Select Size</h4>
                
                <RadioGroup 
                    defaultValue='small'
                    className='grid grid-cols-3 gap-4 mt-2'>
                    <div>
                        <RadioGroupItem
                            value="small"
                            id="small"
                            className="peer sr-only"
                            aria-label="small"
                            />
                            <Label
                                className="flex flex-col items-center justify-between rounded-md border-2
                                bg-white p-4 hover:bg-accent hover:text-accent-foreground
                                peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary">
                                      Small
                                </Label>
                    </div>
                    <div>
                        <RadioGroupItem
                            value="medium"
                            id="medium"
                            className="peer sr-only"
                            aria-label="medium"
                            />
                        <Label 
                            htmlFor='medium'
                            className="flex flex-col items-center justify-between rounded-md border-2
                            bg-white p-4 hover:bg-accent hover:text-accent-foreground
                            peer-data-[state=checked]:border-primary [&:has([data-state=checked])]
                            :border-primary">
                            Medium
                        </Label>
                    </div>
                    <div>
                        <RadioGroupItem
                            value="large"
                            id="large"
                            className="peer sr-only"
                            aria-label="large"
                            />
                        <Label 
                            htmlFor='large'
                            className="flex flex-col items-center justify-between rounded-md border-2
                            bg-white p-4 hover:bg-accent hover:text-accent-foreground
                            peer-data-[state=checked]:border-primary [&:has([data-state=checked])]
                            :border-primary">
                             Large
                        </Label>
                    </div>
                </RadioGroup>
                </div>
                 <div>
                    <h4 className='mt-6'>Select Components</h4>
                
                <RadioGroup 
                    defaultValue='small'
                    className='grid grid-cols-3 gap-4 mt-2'>
                    <div>
                        <RadioGroupItem
                            value="frame"
                            id="frame"
                            className="peer sr-only"
                            aria-label="frame"
                            />
                            <Label
                                className="flex flex-col items-center justify-between rounded-md border-2
                                bg-white p-4 hover:bg-accent hover:text-accent-foreground
                                peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary">
                                      Frame
                                </Label>
                    </div>
                    <div>
                        <RadioGroupItem
                            value="propellers"
                            id="propellers"
                            className="peer sr-only"
                            aria-label="propellers"
                            />
                        <Label 
                            htmlFor='propellers'
                            className="flex flex-col items-center justify-between rounded-md border-2
                            bg-white p-4 hover:bg-accent hover:text-accent-foreground
                            peer-data-[state=checked]:border-primary [&:has([data-state=checked])]
                            :border-primary">
                            Propellers
                        </Label>
                    </div>
                    <div>
                        <RadioGroupItem
                            value="motor"
                            id="motor"
                            className="peer sr-only"
                            aria-label="motor"
                            />
                        <Label 
                            htmlFor='motor'
                            className="flex flex-col items-center justify-between rounded-md border-2
                            bg-white p-4 hover:bg-accent hover:text-accent-foreground
                            peer-data-[state=checked]:border-primary [&:has([data-state=checked])]
                            :border-primary">
                             Motor
                        </Label>
                    </div>
                </RadioGroup>
                </div>
                </div>
             </div>
            </DialogContent>
        </Dialog>
    </CardFooter>
    </Card>
  );
};

export default ProductCard;