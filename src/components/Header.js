import {  useState, useContext } from "react";
import { LOGO_URL } from "../utils/constants.js";
import  { Link } from "react-router-dom"
import useOnlineStatus from "../utils/useOnlineStatus.js";
import UserContext from "../utils/UserContext.js";
import { useSelector } from "react-redux";

const Header = () => {
    const [ btnNameReact, setBtnNameReact] = useState("Login");
    //console.log("Header render");

    const onlineStatus = useOnlineStatus();

    const { loggedInUser} = useContext(UserContext);
    console.log(loggedInUser);

    const cartItems = useSelector((store) => store.cart.items); 
    console.log(cartItems);

    return (
        <div className="flex justify-between bg-pink-100 shadow-lg sm:bg-sky-200 lg:bg-green-200">
            <div className="logo-container p-4 m-4">
                <img className="w-40 rounded-full" src= {LOGO_URL}/>
            </div>
            <div className="flex items-center">
                <ul className="flex p-4 m-4">
                <li className="px-4 font-bold text-2xl">Online Status: {onlineStatus ? "🟢" : "🔴" }</li>
                <li className="px-4 font-bold text-2xl"><Link to="/">Home</Link></li>
                <li className="px-4 font-bold text-2xl"><Link to="/about">About Us</Link></li>
                <li className="px-4 font-bold text-2xl"><Link to="/contact">Contact Us</Link></li>
                <li className="px-4 font-bold text-2xl"><Link to="/grocery">Grocery</Link></li>
                <li className="px-4 font-bold text-2xl"><Link to="/cart">Cart - ({cartItems.length} items)</Link></li>
                <button className="login px-4 font-bold text-2xl" onClick={() => {
                    btnNameReact === "Login"
                    ? setBtnNameReact("Logout")
                   : setBtnNameReact("Login");
                }}>
                    {btnNameReact}
                </button>

                <li className="px-4 font-bold"> {loggedInUser}</li>
                </ul>
            </div>
        </div>
    )
};
export default Header;