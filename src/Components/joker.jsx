import React from 'react'
import { useState,useEffect} from 'react'
const joker = () => {
    const [joke, setJoke] = useState({});
    const newjoke= async ()=>{
        const URL='https://api.chucknorris.io/jokes/random'
        const res= await fetch(URL);
        const data= await res.json();
        console.log(data.value);
        setJoke({value:data.value});
    }   
     useEffect(()=>{
        const newfunc=async()=>{
        const URL='https://api.chucknorris.io/jokes/random'
        const res= await fetch(URL);
        const data= await res.json();
        setJoke({value:data.value});
        }
        newfunc();
    },[]
)
  return (
    <div className='p-6'>
        <h1 className='pb-3'>{joke.value}</h1>
        <button className="border-2 border-black bg-black text-white" onClick={newjoke}>newJoke</button>
    </div>
  )
}

export default joker