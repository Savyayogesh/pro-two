import React, { useState } from 'react'
import VegiesData from '../VegiesData'

const Vegetable = () =>{
const[ vegies, setVegies,] = useState(['Karela, Turai, Kaddu'])
console.log(VegiesData)



  return (
    <div>
        <table>
            <thead>
                <tr>
                <th>Sr no</th>
                <th>Name</th>
                <th>Price</th>
                <th>Availabilty</th>
                <th>Action</th>
                </tr>
            </thead>
            <tbody>
                {VegiesData.map((veg,index)=>(
                    <tr keys={index}>
                        <td>{index+1}</td>
                        <td>{veg.name}</td>
                        <td>{veg.price}</td>
                        <td>{veg.quantity > 0 ? <p>In Stock</p>:<p>Out Of Stock</p>}</td>
                        <td><button><img src={veg.image} style={{width:'100px',height:'100px'}}/></button></td>
                    </tr>
                ))}

            </tbody>
        </table>
        <ul>
            {vegies.map((veg, index)=>(
            <li>{veg}</li>
            ))}
        </ul>


    </div>
  )
}
export default Vegetable