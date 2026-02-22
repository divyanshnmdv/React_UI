import React from 'react'
import Section1 from './assets/components/section1/section1'



const user = [
  {img:"https://images.unsplash.com/photo-1614786269829-d24616faf56d?q=80&w=435&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
   intro:"",
   tag:"Satisfied",
   color:"black"
  },
   {img:"https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=1374&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
   intro:"",
   tag:"Underserverd",
   color:"blue"
  },
   {img:"https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=1376&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
   intro:"",
   tag:"Underbanked",
   color:"black"
  },
  
]
const App = () => {
  return (
    <div>
        <Section1 user={user}/>

    </div>
  )
}

export default App