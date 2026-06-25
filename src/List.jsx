import { useState } from "react";

function App() {
  const s=["kite","call","lol"]
  return (
    <>
    {
      s.map((i,index)=>(
        <h2 key={index}>{index}-{i}</h2>
      ))
    }
    </>
  )}
  
  
  export default App;