
import React,{ lazy, Suspense, useEffect, useState } from "react";
import ReactDOM from "react-dom/client";
import Header from "./components/Header.js";
import Body from "./components/Body.js";
import About from "./components/About.js";
import Contact from "./components/Contact.js";
import Cart from "./components/Cart.js";
import Error from "./components/Error.js";
import RestaurantMenu from "./components/RestaurantMenu.js";
import { createBrowserRouter, RouterProvider, Outlet } from "react-router";
import UserContext from "./utils/UserContext.js";
import { Provider } from "react-redux";
import appStore from "./utils/appStore.js";
//import Grocery from "./components/Grocery.js";

const Grocery = lazy(() => import("./components/Grocery.js"));


const Applayout = () => {
    const [userName, setUserName] = useState();

    useEffect(() => {
        const data = {
            name:"Sourav Paul",
        };
        setUserName(data.name);
    }, []);

    return (
        <Provider store={appStore}>
        <UserContext.Provider value={{loggedInUser: userName, setUserName}}>
        <div className="app">
            <Header/>
            <Outlet/>
        </div>
        </UserContext.Provider>
        </Provider>
    );
};

const appRouter = createBrowserRouter([
    {
        path: "/",
        element: <Applayout />,
        children: [
        {
            path: "/",
            element: <Body />,
        },      
        {
            path: "/about",
            element: < About />,
        },
        {
            path: "/contact",
            element: < Contact />,
        },
        {
            path: "/grocery",
            element: ( <Suspense fallback={<h1>Loading....</h1>}>
                < Grocery />
            </Suspense>
            ),
        },
        {
            path: "/cart",
            element: < Cart />,
        },
        {
            path: "/restaurants/:resid",
            element: < RestaurantMenu />,
        },
     ],
        errorElement: <Error />,
    },
    
]);

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(<RouterProvider router={appRouter} />);