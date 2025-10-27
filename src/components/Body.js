import RestaurantCard, {withPromtedLabel} from "./RestaurantCard.js";
import { useState, useEffect, useContext } from "react";
import Shimmer from "./Shimmer.js";
import { Link } from "react-router";
import useOnlineStatus from "../utils/useOnlineStatus.js";
import UserContext from "../utils/UserContext.js";


const Body = ()=> {
// local State various - Super powerful variable
    const [listOfRestaurants, setListOfRestaurant] = useState([]);
    const [filteredRestaurant, setFilteredRestaurant] = useState([]);
        
    const [ searchText, setSearchText] = useState("");

    const RestaurantCardPromoted = withPromtedLabel(RestaurantCard);

    // Whenever state variables update, react triggers a reconciliation cycle(re-renders the component)
    console.log("Body Rendered", listOfRestaurants);

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        const data = await fetch(
            "https://www.swiggy.com/dapi/restaurants/list/v5?lat=12.9351929&lng=77.62448069999999&page_type=DESKTOP_WEB_LISTING"
        );

        const json = await data.json();

        console.log(json);


        setListOfRestaurant(json?.data?.cards[4]?.card?.card?.gridElements?.infoWithStyle?.restaurants);
        setFilteredRestaurant(json?.data?.cards[4]?.card?.card?.gridElements?.infoWithStyle?.restaurants);
        
    };

    const onlineStatus = useOnlineStatus();

    if(onlineStatus === false)
        return (
            <h1>
                Looks like you are offline!! Please your internet connection;
            </h1>
        );

        const { loggedInUser, setUserName} = useContext(UserContext);

    return listOfRestaurants.length === 0 ? (
        <Shimmer/>
    ) : (
        <div className="body">
        <div className="filter flex">
            <div className="search p-4 m-4">
                <input 
                type="text" 
                className="border border-solid border-black" 
                value={searchText} 
                onChange={(e) => {
                    setSearchText(e.target.value);
                }}
                />
                <button className="px-4 py-0.5 bg-amber-200 hover:bg-amber-300 m-4 rounded-lg"
                onClick={() => {
                    // filter the restaurant cards and update the UI
                    console.log(searchText);

                    const filteredRestaurant = listOfRestaurants.filter(
                        (res)=> res.info.name.toLowerCase().includes(searchText.toLowerCase())
                    );

                    setFilteredRestaurant(filteredRestaurant);

                }}>Search</button>
            </div>
            <div className=" m-4 p-4 flex items-center">
            <button 
                className="px-4 py-1  bg-green-200 hover:bg-green-300 m-4 rounded-lg " 
                onClick={() => {
                const filteredList = listOfRestaurants.filter(
                    (res) => res.info.avgRating > 4
                );
                setListOfRestaurant(filteredList);
            }}>
                 Top Rated restaurants
                 </button>
            </div>
            <div className="m-4 p-4 flex items-center">
                <label>User Name:</label>
                <input className="border border-black p-2" 
                    value={loggedInUser}
                    onChange={(e) => setUserName(e.target.value)}
                />
            </div>
            </div>
            <div className="flex flex-wrap">
                {filteredRestaurant.map((restaurant) => (
                    <Link
                    key={restaurant.info.id}
                    to={"/restaurants/" + restaurant.data}
                    >
                    {restaurant.promoted ? (
                        <RestaurantCardPromoted resData={restaurant} />
                    ) : (
                        <RestaurantCard resData={restaurant} />
                    )}
                    </Link>
                ))}
            </div>
        </div>
    );
};

export default Body;