import { useContext, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { ShopContext } from "../context/ShopContext.jsx";
import RelatedProduct from "../components/RelatedProduct.jsx";

const Product = () => {

    const {productId} = useParams()
    
    //getting all the product
    const {products}= useContext(ShopContext)

    const [productData,setProductData] = useState(false)
    const [image,setImage]= useState('')


    const fetchProductData = async () =>{
        products.map((item) =>{
            if(item._id === productId){
                setProductData (item)
                setImage(item.image[0])
                return null
            }
        })
    }


    useEffect(() => {
        fetchProductData()
    },[productId])


    return productData ? (
        <div className="border-t-2 container mx-auto pt-10 transition-opacity ease-in duration-500 opacity-100">
            <div className="flex justify-between flex-col sm:flex-row">

                    {/* --------main image---------*/}

                    <div className="mr-8  pb-15  w-[30%] flex items-center justify-end ">
                        <img src={image} className="w-[230px]  rounded-[50%] h-[230px] " alt="" />
                    </div>


                {/* product info */}
                <div className="flex-1">
                    {/*service category  */}
                    <p className="bg-fuchsia-500 inline px-3 py-1 text-[20px] rounded-md text-fuchsia-900">{productData.category}</p>
                    
                    {/* subcategory name  */}
                    <h1 className="font-medium text-4xl mt-2">{productData.subCategory}</h1>

                    {/* service provider name  */}
                    <p className="mt-2 text-neutral-600">{productData.name}</p>

                    {/* service provider area  */}
                    <p className="mt-2 text-neutral-600">{productData.address}</p>

                     {/* service provider gmail */}
                     <p className="my-2 text-neutral-600">{productData.email}</p>
                    {/* <p className="my-5 text-gray-500 md:w-4/5">{productData.description}</p> */}




                   <button className="bg-indigo-700 rounded-md text-white px-8 py-3 text-sm active:bg-gray-700" >Book Appointment</button>
                   <hr className="mt-8 sm:w-4/5"/>

                   <div className="text-sm text-gray-500 mt-4 flex flex-col gap-1">
          
                   </div>



                </div>
            </div>

            {/* descript section  */}
            <div className="mt-">
                    <b className=" pt-3 text-4xl">Description</b>

                <div className="flex flex-col gap-4 pb-6 pt-3 text-sm text-gray-500">
                    <p>{productData.description}</p>
                </div>
            </div>

            {/* display related products  */}
            <RelatedProduct category={productData.category} subCategory={productData.subCategory}/>

        </div>
    ) : <div className="opacity-0"></div>
}

export default Product;


