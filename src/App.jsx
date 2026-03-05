import { Dice1 } from 'lucide-react';
import React, { useState } from 'react'

const App = () => {
  
  const [title, settitle] = useState('');
  const [details, setdetails] = useState('');
  const [task, settask] = useState([])


  const submithandler =(e)=>{
    e.preventDefault();
    console.log("form submit");

    const copytask = [...task];
    copytask.push({title,details});

    settask(copytask);

    settitle('');
    setdetails('');
  }

  const deleteNote = (idx)=>{
    const copytask = [...task];
    copytask.splice(idx,1);

    settask(copytask);
  }

  return (
    <div className='h-screen lg:flex bg-black text-white'>

        <form onSubmit={(e)=>{
          submithandler(e);
        }} className='flex gap-4 lg:w-1/2 p-10 flex-col items-center'>
          <input value={title} 
          type="text" placeholder='Notes heading...' 
          className='px-5 w-full font-medium py-2 border-2 outline-none rounded'
          onChange={(dets)=>{
            settitle(dets.target.value);
          }}
          />

          <textarea 
            required  
            type="text" 
            placeholder='Type...'
            className='px-5 w-full font-medium h-75 flex item-start flex-row py-2 border-2 outline-none rounded'
            value = {details}
            onChange={(dets)=>{
              setdetails(dets.target.value);
            }}
          ></textarea>

          <button className='bg-white font-medium w-full outline-none text-black px-5 py-2 rounded'>Add Note</button>

        </form>
        <div className='p-10 bg-black border-l-2 lg:w-1/2'>
            <h1 className='text-3xl font-bold text-white'>Added Notes</h1>
              <div className='flex flex-wrap item-start gap-10 justify-center mt-5 h-full overflow-auto'>
                {task.map(function(elem,idx){

                  return <div 
                      key={idx} 
                      className='h-75 w-75 relative justify-between rounded-2xl bg-cover text-white font-bold p-8 bg-[url("https://i.pinimg.com/736x/34/9d/b6/349db6e6e6cbc2522d25eab8979cfd31.jpg")]'>
                        <h3 className='leading-tight text-xl font-bold'>{elem.title}</h3>
                        <p className='text-gray-800 mt-5 font-medium' >{elem.details}</p>
                      <div
                      
                        onClick={()=>{
                          deleteNote(idx);
                        }}
                       className='flex justify-between flex-col items-center mt-30'>
                        <div className='absolute h-8 w-40 flex justify-center items-center font-bold bg-red-500 p-2 rounded-2xl active:scale-95'>Delete</div>
                      </div>

                  </div>
                })}
            </div>
        </div>
    </div>
  )
}

export default App
