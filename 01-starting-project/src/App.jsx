import { useState } from 'react'
import Header from './components/Header'
import UserIn from './components/UserIn'
import Output from './components/Output'

function App() {
  const [userInput, setUserInput] = useState({
    initialInvestment: '',
    annualInvestment: '',
    expectedReturn: '',
    duration: '',
  });

  function calculateInvestment(inputIdentifier, newValue) {
    setUserInput(previousInput => {
      return {
        ...previousInput,
        [inputIdentifier]: newValue,
      }
    });
  }
  
  return (
    <>
    <Header/>
    <UserIn userInput={userInput} onChange={calculateInvestment}/>
    <Output userInput={userInput}/>
    </>
  )
}

export default App
