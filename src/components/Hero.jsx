import { useContext } from "react";
import search_icon from "../assets/search_icon.png";
import { ShopContext } from "../context/ShopContext.jsx";
import { Link} from 'react-router-dom';
import cleaning_pic from "../assets/mop.png"
import repair_pic from "../assets/support.png"
import painting_pic from "../assets/paintbrush.png"
import shifting_pic from '../assets/cargo-truck.png'
import plumbing_pic from '../assets/plumbing.png'
import electric_pic from '../assets/Electric.png'

function Hero() {

     const {search,setSearch} = useContext(ShopContext)
     
  return (
   <div className=" pb-10">
    <div>
        <hr />
    </div>

     <div className='flex items-center gap-3 flex-col justify-center pt-14 pb-7'>
        <h2 className='font-bold text-[46px] text-center'>
            Find Home 
            <span className='text-purple-700'> Service/Repair</span>
            <br></br> Near You</h2>
        <h2 className='text-xl text-gray-400'>Explore Best Home Service & Repair near you</h2>
    </div>

   {/* for search bar */}
    <div className="">
         <div className=" text-center">
            <div className="inline-flex items-center justify-center border border-gray-400 px-5 my-5 rounded-full w-[40%]">
              <input value={search} onChange={(e) => setSearch(e.target.value)} className="flex-1 outline-none bg-inherit text-sm h-7" type="text" placeholder="Search" />
              <img className=" w-4" src={ search_icon} alt="" />
            </div>
        </div>
    </div>

    {/* for catagories */}
    <div className="flex mt-5 justify-between w-[60%] mx-auto">
         <Link  className='flex bg-fuchsia-200 px-8 py-2 rounded-md flex-col hover:text-black hover:font-bold items-center gap-1'>  
            <img className="w-[50px]"  src={cleaning_pic} alt="" />       
            <p>Cleaning</p>
         </Link>

         <Link to className='flex bg-fuchsia-200 px-8 py-2 rounded-md flex-col hover:text-black hover:font-bold items-center gap-1'>
            <img className="w-[50px]" src={repair_pic} alt="" />       
            <p>Repair</p>
         </Link>

         <Link t className='flex bg-fuchsia-200 px-8 py-2 rounded-md flex-col hover:text-black hover:font-bold items-center gap-1'>
            <img className="w-[50px]"  src={painting_pic} alt="" />       
            <p>Painting</p>
         </Link>

         <Link  className='flex bg-fuchsia-200 px-8 py-2 rounded-md flex-col hover:text-black hover:font-bold items-center gap-1'>
            <img className="w-[50px]"  src={shifting_pic} alt="" />       
            <p>Shifting</p>
         </Link>

         <Link  className='flex bg-fuchsia-200 px-8 py-2 rounded-md flex-col hover:text-black hover:font-bold items-center gap-1'>
            <img className="w-[50px]"  src={plumbing_pic} alt="" />       
            <p>Plumbing</p>
         </Link>

         <Link  className='flex bg-fuchsia-200 px-8 py-2 rounded-md flex-col hover:text-black hover:font-bold items-center gap-1'>
            <img className="w-[50px]"  src={electric_pic} alt="" />       
            <p>Electric</p>
         </Link>

    </div>
   </div>
  )
}

export default Hero