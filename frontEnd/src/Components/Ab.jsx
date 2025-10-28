
import React, { useContext, useEffect, useState } from 'react'

import { ShopContext } from '../Context/ShopContext'

import { useParams } from 'react-router-dom'
import axios from 'axios'
import { assets } from '../assets/assets'
const Ab = ({title,price,image,brand,rrp,privious_price,type}) => {
     const {currency}=useContext(ShopContext)
     const [predictPrice,setpredictprice]=useState()
    
    //  const form=new FormData()
    // console.log(title)
    
     
    
   

    const predict=async(e)=>{
        const data ={
           
           
           
            brand_name:brand,
            rrp:rrp,
            previous_price:privious_price,
            productType:type
        }
        e.preventDefault()
     
        const response= await axios.post(`http://127.0.0.1:8000/pricePrediction`,data )
        console.log(response.data)
        setpredictprice(response.data.predicted_price)
    }
    

    
    // useEffect(()=>{
    //     title_recomended()
        
    // },[title])
    
 
  return (
      <div>
          <div className=' flex flex-col sm:flex-row gap-5 '>
              <img className=' border border-gray-400 w-96  ml-26' src={image} />
         
          <div>
         
   
      <p className="font-medium text-2xl ml-1">{title}</p>
      <p className="font-medium text-2xl mt-3 ml-1">{currency} {Math.floor(privious_price)}</p>
      <p className=' font-medium text-sm text-gray-500 mt-3  w-[55%]'>A lightweight, usually knitted, pullover shirt, close-fitting and with a round neckline and short sleeves, worn as an undershirt or outer garment.</p>
    
        <button onClick={(e)=>{predict(e)}} className='bg-[#f0c14b] w-40 h-10 mt-5 rounded-md text-sm font-medium'>Prdict</button>
        <p className=' font-medium text-xl  text-green-400 mt-3  w-[55%]'>{predictPrice>=0?`predicted price: ${currency}${predictPrice}`:``}</p>
          </div>
          </div>

         
      </div>
    )
}

export default Ab