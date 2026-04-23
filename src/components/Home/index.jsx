import { useEffect, useState } from "react"
import Header from "../Header"
import Items from "../Items"
import './index.css'

const Home=()=>{

    const [itemsList,setItemsList] = useState([]);
    const [searchName,setSearchName] = useState("");

    useEffect(()=>{
        const getItemsList=async()=>{
            const url="https://www.themealdb.com/api/json/v1/1/filter.php?a=Canadian";
            const response = await fetch(url)
            const fetchedData = await response.json()
            setItemsList(fetchedData.meals)
        }
        getItemsList()
    },[])

    const onClickSupriceMe=async()=>{
        const url="https://www.themealdb.com/api/json/v1/1/random.php";
        const response = await fetch(url)
        const fetchedData = await response.json()
        setItemsList(fetchedData.meals)
    }

    const onClickIndianItems=async()=>{
        const url="https://www.themealdb.com/api/json/v1/1/filter.php?a=Indian";
        const response = await fetch(url)
        const fetchedData = await response.json()
        setItemsList(fetchedData.meals)
    }

    const onClickCanadianItems=async()=>{
        const url="https://www.themealdb.com/api/json/v1/1/filter.php?a=Canadian";
        const response = await fetch(url)
        const fetchedData = await response.json()
        setItemsList(fetchedData.meals)
    }

    const onClickChickenItems=async()=>{
        const url="https://www.themealdb.com/api/json/v1/1/filter.php?c=Chicken";
        const response = await fetch(url)
        const fetchedData = await response.json()
        setItemsList(fetchedData.meals)
    }

    const onClickSeafoodItems=async()=>{
        const url="https://www.themealdb.com/api/json/v1/1/filter.php?c=Seafood";
        const response = await fetch(url)
        const fetchedData = await response.json()
        setItemsList(fetchedData.meals)
    }

    const onChangeSearchName=(event)=>{
        setSearchName(event.target.value);
    }

    const listOfSearchItem=itemsList.filter((eachItem)=>eachItem.strMeal.toLowerCase().includes(searchName.toLowerCase()))
    
    return (
        <div>
            <Header/>
            <div className='search-section'>
                <h1>Recipe Finder</h1>
                <div className='search-cont'>
                    <input type="search" placeholder='Search recipes by name...' value={searchName} onChange={onChangeSearchName}/>
                    <button onClick={onClickSupriceMe}>Suprise Me</button>
                </div>
                <div className='item-section'>
                    <button onClick={onClickChickenItems}>Chicken</button>
                    <button>Dessert</button>
                    <button>Vegan</button>
                    <button onClick={onClickSeafoodItems}>Sea Food</button>
                </div>
            </div>
            <div className="menu-section">
                <div className="filter-name">
                    <button onClick={onClickCanadianItems}>Canadian</button>
                    <button onClick={onClickIndianItems}>Indian</button>
                    <button>Italian</button>
                    <button>Mexican</button>
                    <button>Japanese</button>
                </div>
                <div className="items-cont">
                    {listOfSearchItem.map((item)=><Items key={item.idMeal} itemDetails={item}/>)}
                </div>
            </div>
        </div>
    )
}

export default Home