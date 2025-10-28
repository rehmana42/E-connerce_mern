import React, { useContext, useEffect, useState } from 'react'
import { assets } from '../assets/assets'
import { ShopContext } from '../Context/ShopContext'
import { useParams } from 'react-router-dom'
import axios from 'axios'
import Ab from '../Components/Ab'
import MlCard from '../Components/MlCard'
const Detail = () => {
    const {currency}=useContext(ShopContext)
    const{title}=useParams()
    const [product,setproduct]=useState({})
    const[Recommendproduct,setRproducts]=useState([])
    const getItem=async()=>{
        const response=await axios.post(`http://127.0.0.1:8000/product/${title}`)
        setproduct( response.data.product[0])
    }
    const title_recomended=async()=>{
      
      const response=await axios.post( `http://127.0.0.1:8000/recomended/${title}`)
      // console.log(response.data.recomended_product)
      setRproducts(response.data.recomended_product)
  }


  useEffect(()=>{
    getItem()
    title_recomended()
  },[title])
//   useEffect(()=>{
//     console.log(Recommendproduct)
// },[Recommendproduct])
    // useEffect(()=>{
      
    // },[])
  return (
    <div>
      <div>

      
        {
            
                <Ab title={product.title} price={product.current_price} image={product.images} brand={product.brand_name} rrp={product.rrp} privious_price={product.previous_price} type={product.productType} />
            
        }
        </div>
        <div className='grid grid-cols-2  sm:grid-cols-4  gap-4 px-2 ml-2'>
            
            { Recommendproduct.length >0?
                Recommendproduct.map((item,ids)=>{
                  return <MlCard key={ids} title={item.title} images={item.images} current_price={item.current_price}  />
                }): <p className=' font-medium text-xl  text-green-400 mt-3  w-[55%]'>No Recomended Product</p>
              }
            </div>

    </div>
  )
}

export default Detail