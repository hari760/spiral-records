import { useState,useEffect } from 'react'
import { ProductCard } from './ProductCard.jsx'



export function Products(props){
    
    const[products,setProducts]=useState(undefined)
    useEffect(()=>{
        async function fetchProducts(props){
            const queryParams = new URLSearchParams(props)
            console.log(`/api/products?${queryParams}`)
            const res = await fetch(`/api/products?${queryParams}`)
            setProducts(await res.json())
        }
        fetchProducts(props)
    },[props])
    const renderedProducts = products ? products.map(product=><ProductCard key = {product.title} product ={product}/> ) : undefined
    console.log(renderedProducts)

    
    return(
        <>
            <main className="products" id="products-container">{renderedProducts}</main>
        </>
    )
}