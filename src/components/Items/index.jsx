import { useState } from 'react';
import './index.css'
import { GrFavorite } from "react-icons/gr";

const Items=({itemDetails})=>{

    const [favourite,setFavourite] = useState(false)
    const {strMeal, strMealThumb} = itemDetails

    const onClickFavourite=()=>{
        setFavourite(prev=>!prev)
    }
    return(
        <div className="item-container">
            <img src={strMealThumb} atl={strMeal} className="food-image"/>
            <div className='item-name-cont'>
                <h3>{strMeal}</h3>
                <button onClick={onClickFavourite}><GrFavorite className={favourite ? "fav-active" : "fav"}/></button>
            </div>
        </div>
    )
}
export default Items