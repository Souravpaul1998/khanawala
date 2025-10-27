import { useContext } from "react";
import { CDN_URL } from "../utils/constants.js";
import UserContext from "../utils/UserContext.js";


const RestaurantCard = (props) => {
    const { resData } = props;

    const { name, cuisines, avgRating, costFortwo, sla } = resData?.info;
    const { cloudinaryImageId } = resData?.info;
    const {loggedInUser } = useContext(UserContext)
    
    return (
        <div className="p-4 m-4 w-[250px] rounded-md bg-gray-200 hover:bg-gray-400" >
            <img className="rounded-md"
                alt="res-logo"
                src= { CDN_URL +cloudinaryImageId}
            />
            <h3 className="font-bold px-4 m-2">{name}</h3>
            <h4>{cuisines.join(",")}</h4>
            <h4>{avgRating} stars</h4>
            <h4>{costFortwo}</h4>
            <h4>{sla?.slaString} minutes</h4>
            <h4>User: {loggedInUser} </h4>
        </div>
    );
};

// Higher Order Component

// input- RestaurantCard => RestaurantCardPromoted

export const withPromtedLabel = (RestaurantCard) => {
    return (props) => {
        return (
            <div>
                <label>Promoted</label>
                <RestaurantCard {...props} />
            </div>
        );
    };
};


export default RestaurantCard;