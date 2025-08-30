import { useState, useCallback, useEffect } from 'react'
import './App.css'

function App() {

  const [isNumAllowed, setNumAllowed ]= useState(true);
  const [isSymAllowed, setSymAllowed ]= useState(true);
  const [pswdLength, setPswdLength ]= useState(7);
  const [password, setPassword ]= useState("");

  const generatePassword =  useCallback(
    () => {
    let chars = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
    if(isNumAllowed) chars += "0123456789";
    if(isSymAllowed) chars += "!@#$%^&*()_+~`|}{[]:;?><,./-=";

    let pass= "";
    for (let i = 1 ; i < pswdLength; i++){
      const randomNum = Math.floor(Math.random() * chars.length + 1);
      pass += chars.charAt(randomNum);
    }
    setPassword(pass);
  }, [isNumAllowed, isSymAllowed, pswdLength]
  )


 useEffect(() => {
    generatePassword();
  }, [isNumAllowed, isSymAllowed, pswdLength])

  return (
    <div className="bg-slate-900 h-screen ">
      <h1 className='text-gray-50 text-5xl font-bold text-center pt-5'>Password Gen</h1>
      <div className='flex flex-col items-center justify-center mt-20 gap-5'>
        <input className='bg-slate-800 text-gray-50 text-2xl font-semibold rounded-md px-3 py-2 w-96 text-center' type="text" value={password} readOnly></input>
      </div>

      <div className='flex flex-col items-center justify-center mt-10 gap-5'>
        <div className='flex gap-3'>
          <label className='text-gray-50 text-lg font-semibold' htmlFor="length" value={pswdLength} >Password Length: {pswdLength}</label>
          <input className='rounded-md px-2' type="range" name="length" id="length" min="4" max="20" value={pswdLength} onChange={(e) => setPswdLength(e.target.value)} />
        </div>
      </div>
      <div className='flex gap-3 items-center justify-center '>
          <label className='text-gray-50 text-lg font-semibold' htmlFor="numAllowed">Include Numbers</label>
          <input type="checkbox" name="numAllowed" id="numAllowed" checked={isNumAllowed} onChange={() => setNumAllowed((prev)=>!prev)}></input>
      
          <label className='text-gray-50 text-lg font-semibold ml-[20px]' htmlFor="symAllowed">Include Symbols</label>
          <input type="checkbox" name="symAllowed" id="symAllowed" checked={isSymAllowed} onChange={ () => setSymAllowed( (prev)=>!prev)}></input>  
    
      </div>  
    </div>
  )
}

export default App
