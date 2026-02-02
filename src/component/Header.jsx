import React from 'react'
const NavLinks=[
    {title:"About", url:"/about"},
    {title:"Room & Suites",url:"/room"},
    {title:"Amenities",url:"/amenities"},
    {title:"Dining",url:"/dining"},
    {title:"Contact Us",url:"/contact"},
]

function Header() {
    return (
      <div className="hidden md:flex justify-center gap-12 items-center bg-violet-400 font-bold font-serif">
        {NavLinks.map((el, indx) => (
          <a href={el.url} key={indx}>
            {el.title}
          </a>
        ))}
      </div>
    );
}

export default Header
