import { useState } from "react";

function App() {
const s=[{

id:1,
name:"Bhavs",
age:19
},
{
id:2,
name:"venky",
age:17
},
{
id:3,
name:"Amma",
age:38
},
{
id:4,
name:"Nanna",
age:40
}
]
return(
 <>
 <table border="1">
  <thead>
    <tr>
      <th>name </th>
      <th>age  </th>
    </tr>
  </thead>
  <tbody>
    {
s.map((i)=>(
<tr key={i.id}>
<td>{i.name}</td>
<td>{i.age}</td>
</tr>
))
}
  </tbody>
 </table>
 </>
)
}
  
  
  export default App;