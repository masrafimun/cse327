import { createContext, useEffect, useState } from "react";
import { toast } from "react-toastify";
import axios from 'axios';
export const ShopContext = createContext();

// shop context provider
const ShopContextProvider = (props) => {


 //backend url 
 const backendUrl = import.meta.env.VITE_BACKEND_URL


  const [search,setSearch] = useState('');
  const [products,setProducts] = useState([]);



    //product data
  const getProductData = async () =>{
    try{
      const response = await axios.get(backendUrl + '/api/product/list')
      
      if(response.data.success){
        setProducts(response.data.products)
      }
      else{
        toast.error(response.data.message)
      }
    }
    catch(err){

      toast.error(err.message)
    }
  }

  useEffect(() =>{
    getProductData();
  },[])




  //context value
  const value = {search,setSearch,products};

  return (
    <ShopContext.Provider value={value}>{props.children}</ShopContext.Provider>
  );
};

export default ShopContextProvider;

