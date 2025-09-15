import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Card from './components/Card.jsx'
import StoreFonts from './components/StoreFonts.jsx'
import Trends from './components/Trends.jsx'
import TopList from './components/TopList.jsx'
import BiggestChanges from './components/BiggestChanges.jsx'



function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    
    <div className="main">
     <header>
      <h1>Overview</h1>
      <h3>Lorem ipsum, dolor sit amet consectetur adipisicing elit.</h3>
        <input type="text" placeholder='Drop PDF' />
     </header>
      <div className="hero">
       <h2>Total Summary</h2>
       
       <Card title='conversion RAOS' value='0.00%'className='align'></Card>
        <Card title='conversion RAOS' value='6,109%'></Card>
         <Card title='conversion RAOS' value='0.00%'></Card>
          <Card title='conversion RAOS' value='2,101%'></Card>
           <Card title='conversion RAOS' value='2.91%'></Card>
       

      </div>
      <div className="hero2">
        <StoreFonts/>
        <Trends/></div>
        <div className="hero3">
        <BiggestChanges/>
          <TopList/>
        </div>
      
      </div>
 
    </>
  )
}

export default App
