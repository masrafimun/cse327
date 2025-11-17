import { useContext, useEffect, useState } from "react";
import { ShopContext } from "../context/ShopContext.jsx";
import ProductItem from "../components/ProductItem.jsx";
import dropdown_icon from "../assets/dropdown_icon.png"

const Collection = () => {

    const {products} = useContext(ShopContext)

    //filter prodcuts 
    const[filterProducts,setFilterProducts] =useState([])
        const [category, setCategory] = useState(() => (name ? [name] : []));
    



    //for category
    const toggleCategory =(e) =>{
        if(category.includes(e.target.value)){
            setCategory(prev=>prev.filter(item => item != e.target.value))
        }
        else{
            setCategory(prev => [...prev,e.target.value])
        }
    }
 




    

   //apply filter
    const applyfilter = () =>{
        let proudctsCopy = products.slice()

        if(category.length > 0){
         proudctsCopy = proudctsCopy.filter(item =>
         category.some(c => c.toLowerCase() === item.category.toLowerCase())
    );
}


        setFilterProducts(proudctsCopy)


    }

    //for category
    useEffect(() =>{
       applyfilter()
    },[category,products])

    



    //cretign filter
    const [showFilter,setShowFilter] = useState(false)

     return (
        <div className="flex container mx-auto flex-col sm:flex-row gap-1 sm:gap-10 pt-10 border-t">

       
            {/* creating filter  options*/}
            <div className="min-w-60 ">

                <p onClick={()=>setShowFilter(!showFilter)} className="my-2 text-xl flex items-center cursor-pointer gap-2">FILTERS
                     <img className={` h-3 sm:hidden ${showFilter ? 'rotate-90' : ''} `} src={dropdown_icon} alt="" />
                </p>
                <div className={`border border-gray-300 pl-5 py-3 mt-6 ${showFilter ? '' : 'hidden'} sm:block`}>
                    <p className="mb-3 text-2xl font-medium">CATAGORIES</p>
                    <div className="flex flex-col gap-2 text-[20px]  font-light text-gray-700">

                        <p className="flex gap-2  items-center">
                            <input className="scale-125" type="checkbox" value={'Cleaning'} onChange={toggleCategory}/> Cleaning
                        </p> 
                        
                        <p className="flex gap-2 items-center">
                            <input className="scale-125" type="checkbox"  value={'Repair'} onChange={toggleCategory}/> Repair
                        </p> 
                        
                        <p className="flex gap-2 items-center">
                            <input className="scale-125" type="checkbox" value={'Painting'} onChange={toggleCategory}/> Painting
                        </p>

                         <p className="flex gap-2 items-center">
                            <input className="scale-125" type="checkbox" value={'Shifting'} onChange={toggleCategory}/> Shifting
                        </p> 

                         <p className="flex gap-2 items-center">
                            <input className="scale-125" type="checkbox" value={'Plumbing'} onChange={toggleCategory}/> Plumbing
                        </p> 

                         <p className="flex gap-2 items-center">
                            <input className="scale-125" type="checkbox" value={'Electric'} onChange={toggleCategory}/> Electric
                        </p> 
                    </div>
                </div>

                {/* subcatagory filter  */}

            </div>


            {/* right side  */}
            <div className="flex-1">
              <div className="flex justify-between text-base sm:text-2xl mb-4 w-full">
                  <h1>ALL SERVICES</h1>

              </div>

               {/* map products  */}
               <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-4 gap-4 gap-y-6">
                         {filterProducts.map((item, index) => (<ProductItem key={index} id={item._id} image={item.image} name={item.name} category={"Cleaning"} subCategory={"House Cleaning"} address={"255 Grand Park,Ave,New York"}/>))}
               </div>

            </div>

        </div>
    );
};

export default Collection;

