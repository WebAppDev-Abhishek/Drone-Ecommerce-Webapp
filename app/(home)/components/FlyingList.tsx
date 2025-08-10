'use client'
import React, { useState } from 'react';
import FlyingCard, { Flying } from './FlyingCard';

// Add width and height properties to each object in the flying array.
// These dimensions are crucial for the Next.js <Image /> component.
const flying = [
  { id: '1', name: 'RT-01', image: '/Drone.png', price: 50, isAvailable: true, width: 200, height: 200 },
  { id: '2', name: 'RT-02', image: '/motors.png', price: 50, isAvailable: true, width: 200, height: 200 },
  { id: '3', name: 'RT-03', image: '/fan.png', price: 50, isAvailable: true, width: 200, height: 200 },
];

const FlyingList = () => {
  const [selectedItems, setSelectedItems] = useState<Flying[]>([]);

  const handleCheckBoxCheck = (item: Flying) => {
    setSelectedItems((prevSelectedItems) => {
      const isAlreadyExists = prevSelectedItems.some((selectedItem) => selectedItem.id === item.id);

      if (isAlreadyExists) {
        return prevSelectedItems.filter((selectedItem) => selectedItem.id !== item.id);
      } else {
        return [...prevSelectedItems, item];
      }
    });
  };

  return (
    <section className='mt-6'>
      <h3>Flying List</h3>
      <div className='grid grid-cols-3 gap-4 mt-2'>
        {flying.map((item) => (
          <FlyingCard
            flying={item}
            key={item.id}
            selectedFlyings={selectedItems}
            handleCheckBoxCheck={handleCheckBoxCheck}
          />
        ))}
      </div>
    </section>
  );
};

export default FlyingList;