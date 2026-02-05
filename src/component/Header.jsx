import React from 'react'
const NavLinks=[
    {title:"About", url:"/about"},
    {title:"Room & Suites",url:"/room"},
    {title:"Amenities",url:"/amenities"},
    {title:"Dining",url:"/dining"},
    {title:"Contact Us",url:"/contact"},
]
// flex justify-center gap-12 border border-gray-300 rounded-full w-300 items-center bg-violet-400 font-bold font-serif h-15
function Header() {
    return (
      <div className=" container mx-auto font-bold font-serif h-15 border-2 flex justify-center items-center gap-8 bg-violet-400 rounded-3xl w-250">
        <div className='flex flex-col'>
          <img src="./logo.jpg" alt="" className='h-7 w-7 items-center justify-center' />
          <p>Hotel Country Villa</p>
        </div>
        {NavLinks.map((el, indx) => (
          <a href={el.url} key={indx} className="text-2xl">
            {el.title}
          </a>
        ))}
      </div>
    ); 
}

export default Header
