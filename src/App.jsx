import {useState} from "react";

import Header from "./Header";
import Products from "./Products";
import Footer from "./Footer";


function App(){


const [cartCount,setCartCount]=useState(0);



return(

<>

<Header cartCount={cartCount}/>

<Products setCartCount={setCartCount}/>

<Footer/>


</>


)

}


export default App;