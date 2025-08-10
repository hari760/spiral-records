import { images } from '../assets/index.js'
import { useNavigate } from 'react-router-dom'


export function ProductCard(props){
    const album = props.product
    const navigate = useNavigate()

    function gotToProductPage(){
        navigate(`/product/${album.id}`)
    }
    
     
    return (
      <div className="product-card" onClick = {gotToProductPage} key = {album.title}>
        <img src={images[album.image]} alt={album.title}/>
        <h2>{album.title}</h2>
        <h3>{album.artist}</h3>
        <p>${album.price}</p>
        <button className="add-btn">Add to Cart</button>
        <p className="genre-label">{album.genre}</p>
      </div>
    )
}