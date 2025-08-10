"use client"
import Image from 'next/image'
import { Button } from '@/components/ui/button'
import React from 'react'
import { cn } from '@/lib/utils'
import { CircleCheck } from 'lucide-react'

export type Flying = {
    id: string;
    name: string;
    image: string;
    price: number;
    isAvailable: boolean;
}


type PropType = {
    flying: Flying;
    selectedFlyings: Flying[];
    handleCheckBoxCheck: (flying:Flying) => void;

}

const FlyingCard = ({flying, selectedFlyings, handleCheckBoxCheck}: PropType) => {
const isCurrentSelected = selectedFlyings.some((element)=> element.id === flying.id);

  return (
    <Button
        onClick={() => handleCheckBoxCheck(flying)}
        variant={'outline'}
        className={cn('flex flex-cal h-24', isCurrentSelected ? 'border-primary' : '')}>
        <Image src={flying.image} width={80} alt={flying.name} />
        <h4>{flying.name}</h4>
        <p>&#8377;{flying.price}</p>
        {isCurrentSelected && <CircleCheck className='absolute top-1 right-1 text-primary'/>}
    </Button>
  )
}

export default FlyingCard