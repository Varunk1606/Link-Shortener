import React from 'react';
import Link from 'next/link';

const Navbar = () => {
    return (
        <nav className='h-16  bg-blue-950 flex justify-between px-10 items-center text-white '>
            <div className="logo font-bold text-2xl p-1 px-2 rounded-2xl hover:bg-blue-800">
                <Link href="/">BitLinks</Link>
            </div>
            <ul className='flex gap-5 font-bold text-lg'>
                <Link href='/' className='p-1 px-2 rounded-2xl hover:bg-blue-800'><li>Home</li></Link>
                <Link href='/about' className='p-1 px-2 rounded-2xl hover:bg-blue-800'><li>About</li></Link>
                <Link href='/shorten' className='p-1 px-2 rounded-2xl hover:bg-blue-800'><li>Shorten</li></Link>
                <Link href='/help' className='p-1 px-2 rounded-2xl hover:bg-blue-800'><li>Help</li></Link>
            </ul>
        </nav>
    )
}

export default Navbar;
