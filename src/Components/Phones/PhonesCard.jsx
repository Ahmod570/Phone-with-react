import React from 'react'
import { Link } from 'react-router'

export default function PhonesCard({phone}) {
  return (
    <>
    
    <div className="card border-amber-100  bg-base-300 w-96 pt-4 shadow-sm">
  <figure>
    <img className='rounded-xl'
      src={phone.image}
      alt="Shoes" />
  </figure>
  <div className="card-body">
    <h2 className="card-title">{phone.phone_name}</h2>
    <p>A card component has a figure, a body part, and inside body there are title and actions parts</p>
   
     <Link to={`/phone/${phone.slug}`}><div className="card-actions justify-end">
      <button className="btn btn-primary">Details</button>
    </div></Link>
  </div>
</div>
    </>
  )
}
 