import React, { useState,useEffect} from 'react'
import PhonesCard from '../Components/Phones/PhonesCard';
export default function Home() {
  const [data,setData]= useState([]) 
  useEffect(()=>{
    console.log(data);
    fetch("https://openapi.programming-hero.com/api/phones?search=a")
    .then(res=>res.json())
  .then(data=>setData(data.data))
  },)
  return (
    <>
   <div className='grid grid-cols-3 gap-4 m-4'>
     {
      data.map(phone=><PhonesCard phone={phone} key={phone.slug}/>)

    }
   </div>
   
    
    </>
  )
}