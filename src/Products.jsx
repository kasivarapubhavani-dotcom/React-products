import { useState } from "react";


function Products({setCartCount}) {


const [search,setSearch] = useState("");
const [maxPrice,setMaxPrice] = useState(100000);



const products=[

{
id:1,
name:"Laptop",
description:"High Performance Laptop",
price:50000,
rating:4.8
},

{
id:2,
name:"Mobile",
description:"5G Smartphone",
price:25000,
rating:4.5
},

{
id:3,
name:"Headphones",
description:"Wireless Headphones",
price:3000,
rating:4.2
},

{
id:4,
name:"Smart Watch",
description:"Fitness Tracking Watch",
price:5000,
rating:4.6
},

{
id:5,
name:"Tablet",
description:"Android Tablet",
price:18000,
rating:4.4
},

{
id:6,
name:"Keyboard",
description:"Mechanical Gaming Keyboard",
price:2500,
rating:4.3
},

{
id:7,
name:"Mouse",
description:"Wireless Optical Mouse",
price:1200,
rating:4.1
},

{
id:8,
name:"Monitor",
description:"24 inch Full HD Monitor",
price:12000,
rating:4.5
},

{
id:9,
name:"Printer",
description:"All in One Inkjet Printer",
price:8500,
rating:4.2
},

{
id:10,
name:"Bluetooth Speaker",
description:"Portable Bluetooth Speaker",
price:2200,
rating:4.4
},

{
id:11,
name:"Power Bank",
description:"20000mAh Fast Charging Power Bank",
price:1800,
rating:4.3
},

{
id:12,
name:"Webcam",
description:"HD Video Calling Webcam",
price:1500,
rating:4.0
},

{
id:13,
name:"USB Cable",
description:"Fast Charging Type-C Cable",
price:500,
rating:4.6
},

{
id:14,
name:"Smart TV",
description:"43 inch 4K Ultra HD Smart TV",
price:45000,
rating:4.7
},

{
id:15,
name:"Gaming Console",
description:"Next Generation Gaming Console",
price:40000,
rating:4.8
},

{
id:16,
name:"Camera",
description:"Digital DSLR Camera",
price:55000,
rating:4.9
},

{
id:17,
name:"External Hard Disk",
description:"1TB Portable Storage Device",
price:4500,
rating:4.5
},

{
id:18,
name:"Router",
description:"High Speed WiFi Router",
price:3000,
rating:4.2
},

{
id:19,
name:"Laptop Stand",
description:"Adjustable Aluminum Laptop Stand",
price:1500,
rating:4.4
},

{
id:20,
name:"Microphone",
description:"Professional Recording Microphone",
price:7000,
rating:4.6
}

];



let filteredProducts = products

.filter((product)=>
product.name
.toLowerCase()
.includes(search.toLowerCase())
)

.filter((product)=>
product.price <= maxPrice
);



return(

<div style={{padding:"20px"}}>


<h1 style={{textAlign:"center"}}>
Products
</h1>



<div
style={{
display:"flex",
justifyContent:"center",
gap:"20px",
marginBottom:"20px"
}}
>


<input

type="text"

placeholder="Search Product..."

onChange={(e)=>
setSearch(e.target.value)
}

style={{
padding:"10px",
width:"300px"
}}

/>



<select

onChange={(e)=>
setMaxPrice(Number(e.target.value))
}

style={{
padding:"10px"
}}

>

<option value="100000">
All Price
</option>


<option value="5000">
Below ₹5000
</option>


<option value="20000">
Below ₹20000
</option>


</select>



</div>





<div

style={{
display:"flex",
flexWrap:"wrap",
justifyContent:"center",
gap:"20px"
}}

>


{

filteredProducts.map((product)=>(


<div

key={product.id}

style={{

width:"260px",
background:"#dcf6a0",
padding:"20px",
borderRadius:"15px",
boxShadow:"0 4px 12px gray"

}}

>


<h3>
Product ID: {product.id}
</h3>


<h2>
Name: {product.name}
</h2>


<p>
Description:{product.description}
</p>


<h3>
Price:{product.price}/-
</h3>


<p>
Rating:{product.rating}
</p>



<button

onClick={()=>setCartCount(c=>c+1)}

style={buttonStyle}

>

Add To Cart

</button>



<button

onClick={()=>
alert(`${product.name} Purchased Successfully`)
}

style={buttonStyle}

>

Buy Now

</button>


</div>


))

}


</div>


</div>

)

}


const buttonStyle={

background:"#4f46e5",
color:"white",
border:"none",
padding:"10px",
borderRadius:"8px",
margin:"5px",
cursor:"pointer"

}


export default Products;