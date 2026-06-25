import { useState } from "react";

function App() {
  const [show, setShow]=useState(false);
  return (
    <>
    <input type={show?"text":"password"}/>
    <button onClick={
      ()=>{setShow(!show)}
    }>{show?"Hide":"show"}</button>
    </>
  )}
  
  
  export default App;