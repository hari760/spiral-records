
import { TopBar } from '../components/TopBar.jsx'
import { Header } from '../components/Header.jsx'
import { FilterSec } from '../components/FilterSec.jsx'
import { Products } from '../components/Products.jsx'
import { Footer } from '../components/Footer.jsx'
import { useState } from 'react'


export function HomePage() {
  const[search,setSearch] = useState("")
  const[genre,setGenre] = useState("")
  
  console.log("rendred")
  
  return (
    <>
      <TopBar search = {search} setSearch = {setSearch}/>
      <Header/>
      <FilterSec genre = {genre} setGenre = {setGenre}/>
      <Products search = {search} genre ={genre} />
      <Footer/>
    </>
  )
}

