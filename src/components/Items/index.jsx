import './index.css'
const Items=({itemDetails})=>{
    const {strMeal, strMealThumb} = itemDetails
    return(
        <div className="item-container">
            <img src={strMealThumb} atl={strMeal} className="food-image"/>
            <h3>{strMeal}</h3>
        </div>
    )
}
export default Items