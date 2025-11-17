import { Link } from "react-router-dom";
import { ShopContext } from "../context/ShopContext.jsx";

const ProductItem = ({ id, image, name,category,subCategory,address,}) => {
  // Getting currency from context
  const  currency  = "$";
  

  return (
  
    <Link className="text-gray-700 border rounded cursor-pointer" to={`/product/${id} `}>
      <div onClick={() => window.scrollTo(0, 0)} className="overflow-hidden ">
        <img
          className="hover:scale-110 rounded-md h-[150px] w-full transition ease-in-out"
          src={image[0]}
          alt={name}
        />
      </div>

      <div className="px-2 my-4">
         {/* category  */}
         <p className=" bg-fuchsia-400 text-fuchsia-900 rounded-md inline px-3 py-1  mb-1.5 text-sm">{category}</p>
          {/* sub category  */}
          <p className="text-2xl font-bold">{subCategory}</p>
          {/* service provider name  */}
         <p className="text-fuchsia-900  pb-1 text-sm">{name}</p>
         {/* service provider address  */}
         <p className="text-sm mb-3">{address}</p>

         <p className="bg-fuchsia-600 hover:text-black inline hover:bg-fuchsia-500 my-2 px-3 text-white rounded-md py-2">Book Now</p>
      </div>
    </Link>
  );
};

export default ProductItem;