import { useState } from 'react'
import Header from './components/Header'
import UserIn from './components/UserIn'
import Output from './components/Output'

function App() {
  const [userInput, setUserInput] = useState({
    initialInvestment: 0,
    annualInvestment: 0,
    expectedReturn: 0,
    duration: 0
  });

  function calculateInvestment(inputIdentifier, newValue) {
    setUserInput(previousInput) => {
      return {
        ...previousInput,
        [inputIdentifier]: newValue
      }
    };
  }
  
  return (
    <>
    <Header/>
    <UserIn userInput={userInput} onChange={calculateInvestment}/>
    <Output/>
    </>
  )
}

export default App
