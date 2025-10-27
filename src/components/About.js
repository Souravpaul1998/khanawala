import { Component } from "react";
import UserClass from "./UserClass.js"
import User from "./User.js";
import UserContext from "../utils/UserContext.js";

class About extends Component {
    constructor(props) {
        super(props);

        //console.log("Parent Constructor");
    }

    componentDidMount(){
        //console.log("Parent Component Did Mount");
    }

    render() {
        //console.log("Parent Render");
        return (
            <div>
                <h1>About Class Component</h1>
                <div>
                    loggedInUser
                    <UserContext.Consumer>
                        {({ loggedInUser })=> (
                            <h1 className="text-xl font-bold">{loggedInUser}</h1>
                        )}
                    </UserContext.Consumer>
                </div>
                <h2>This is Khanawala web Series</h2>
                <User name={"Sourav Paul (class)"} location={"kolkata"} contact={"6290160467"}/>
                <UserClass name={"Sourav Paul (class)"} location={"kolkata"} contact={"6290160467"}/>
            </div>
        );
    }
}

export default About;