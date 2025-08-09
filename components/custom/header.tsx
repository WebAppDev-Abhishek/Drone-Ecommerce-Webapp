import React from 'react'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select'
import Link from 'next/link'
import { Phone, ShoppingBasket } from 'lucide-react'
import { Button } from '../ui/button'

const Header = () => {
  return (
    <header className='bg-white'>
      <nav className="flex items-center container py-2.5 mx-auto px-4 justify-between">
        <div className='flex items-center space-x-4'>
         <h1>Drone</h1>
          <Select>
            <SelectTrigger className="w-[180px] focus:ring-0">
              <SelectValue placeholder="Select Drone" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="light">MLT-D1</SelectItem>
              <SelectItem value="dark">MLT-D2</SelectItem>
              <SelectItem value="system">MLT-D3</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className='flex items-center gap-4'>
            <ul className='flex items-center font-medium space-x-4'>
                <li><Link className='hover:text-primary' href={"/"}>Menu</Link></li>
                <li><Link className='hover:text-primary' href={"/"}>About</Link></li>
            </ul>
            <div className='relative'>
                <Link href={"/cart"}>
                <ShoppingBasket className="hover:text-primary"/>
                </Link>
                <span className="absolute -top-4 -right-5 h-6 w-6 flex items-center justify-center rounded-full bg-primary font-bold text-white">
                    3
                </span>
            </div>
            <div className='flex items-center ml-12'>
                <Phone/>
                <span>+91 9800 980 980</span>
            </div>
            <Button size={'sm'}>Logout</Button>
        </div>
      </nav>
    </header>
  )
}

export default Header