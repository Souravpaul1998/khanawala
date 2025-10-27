import Shimmer from "./Shimmer";
import { useParams } from "react-router";
import useRestaurantMenu from "../utils/useRestaurantMenu";
import RestaurantCategory from "./RestaurantCategory";
import { useState } from "react";


const RestaurantMenu = ()=> {
    const { resId } = useParams();

    const data= "Dummy Data"
    
    const resInfo = useRestaurantMenu(resId);

    const {showIndex, setShowIndex} = useState(null);

    if (resInfo === null) return <Shimmer />;

    const { name , cuisines, costForTwoMessage} = 
        resInfo?.data.cards[4]?.card?.card?.gridelements?.infoWithStyle?.restaurants?.info;

    const { itemCards } =
        resInfo?.data?.cards[4]?.groupedCard?.cardGroupMap?.REGULAR?.cards[1]?.card?.card;

    const categories = 
        resInfo?.cards[0]?.groupedCard?.cardGroupMap?.REGULAR?.cards.filter(
            (c) =>
                c.card?.["@type"] ===
            "type.googleapis.com/swiggy.presentation.food.v2.Restaurant"
        );
        console.log(categories)
    
        return (
        <div className="text-center">
            <h1 className="font-bold my-6 text-2xl">{name}</h1>
            <p className="font-bold text-lg">{cuisines.join(",")} - {costForTwoMessage}</p>
            
            {/* categories accordions */}
            {categories.map((category) => (
                <RestaurantCategory 
                    key={category?.card?.card.title} 
                    data={category?.card?.card}
                    showItems={index === showIndex ? true : false}
                    setShowIndex= {() => setShowIndex(index)}
                    dummy={dummy}
                />
            ))}
            
        </div>
    )
};

export default RestaurantMenu;