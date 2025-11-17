import React from 'react';
import logo from "../assets/my-logo.png"
import { NavLink ,Link} from 'react-router-dom';
const Header = () => {
    return (
        <div className='flex container mx-auto justify-between'>
            <div className=' flex '>
                <div>
                     <img src={logo} className='w-25 mr-8' alt="Sorry! something went wrong..." />
                </div>


                <ul className='flex gap-5 text-[20px] text-gray-700 items-center'>

                        <NavLink to='/' className='flex hover:text-black hover:font-bold flex-col items-center gap-1'>
                            <p>Home</p>
                            <hr className='w-[80%] border-none h-[1.5px] bg-gray-700 hidden'/>
                        </NavLink>

                        <NavLink to='/collection' className='flex hover:text-black hover:font-bold flex-col items-center gap-1'>
                            <p>Services</p>
                            <hr className='w-[80%] border-none h-[1.5px] bg-gray-700 hidden'/>
                        </NavLink>

                        <NavLink to='/about' className='flex flex-col hover:text-black hover:font-bold items-center gap-1'>
                            <p>About us</p>
                            <hr className='w-[80%] border-none h-[1.5px] bg-gray-700 hidden'/>
                        </NavLink>
               </ul>



            </div>

            <div className=' flex'>
                  <NavLink to='/login' className='flex hover:text-black hover:font-bold text-gray-700 text-[20px] items-center'>
                    <p>Login</p>
                  </NavLink>
            </div>
        </div>
    );
};

export default Header;