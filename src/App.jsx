
  import Login from './components/Login';
  import Singup from './components/Singup';
  import React, { useState } from 'react'; 
  const App = () => {
    const [onSwitch, setonSwitch]  = useState(true);
    return (
      <div>
        {onSwitch ? <Login onSwitch={() =>setpage(false )}/>: <Singup onSwitch={()=> setpage(true)}/> }
      </div>
    )
  }

  export default App

