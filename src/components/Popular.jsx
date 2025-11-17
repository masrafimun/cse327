import React, { useEffect, useState } from 'react';
import { useContext } from 'react';
import { ShopContext } from '../context/ShopContext.jsx';
import ProductItem from './ProductItem.jsx';

const Popular = () => {

     const {products,search} = useContext(ShopContext)
     const[filterProducts,setFilterProducts] =useState([])
     
     //apply filter
    const applyfilter = () =>{
        let proudctsCopy = products.slice()

        if(search){
            proudctsCopy = proudctsCopy.filter(item => item.name.toLowerCase().includes(search.toLowerCase()))
        }

        setFilterProducts(proudctsCopy)


    }
   
    //for category
    useEffect(() =>{
           applyfilter();
    },[search,products])

    return (
        <div className=' container mx-auto'>
            <div>
                <h1 className='text-2xl font-bold'>Popular Business</h1>

                <div className='mt-3'>
                {/* map products  */}
               <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-4 gap-4 gap-y-6">
                         {filterProducts.map((item, index) => (<ProductItem key={index} id={item._id} image={item.image} name={item.name} price={item.price}/>))}
               </div>
                </div>
            </div>
        </div>
    );
};

export default Popular;