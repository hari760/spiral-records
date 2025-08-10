import{ useState,useEffect } from "react"



export function FilterSec(props){
    const[genreList,setGenreList] =useState(undefined)
    const{genre,setGenre} =props
    
    useEffect(()=>{
        async function getGenres() {
            const res = await fetch('/api/products/genres')
            const genres = await res.json() // expects an array of genres as strings: ['rock', 'pop', ...]
            const options = genres.map(option => <option value = {option} key = {option}>{option}</option>)
            setGenreList(options)
        }
        getGenres()
    } ,[]) 
    console.log("page rendered")

    return(
    
        <>
            <section className="genre-select-container">
                <label htmlFor="genre-select">View by genre</label>
                
                <select id="genre-select" onChange = {(event)=>setGenre(event.target.value)} defaultValue={genre}>
                    <option value="">Show All</option>
                    {genreList}
                </select>
            
            </section>
        </> 
    )
}