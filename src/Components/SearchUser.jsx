import React, { useState } from 'react'

export default function SearchUser({onSearch}) {
   const [query,setQuery] =useState(null);
   const handleuser=(e)=>{
    e.preventDefault();
    console.log(query);
    onSearch(query);
    setQuery('');
    
   }
   const handleonchange=(e)=>{
    const v=e.target.value
    setQuery(v)  // trim is used to remove white space 
    if (v.trim()==='') {
      onSearch('')
    }
   }
  return (
    <div>
      <form onSubmit={handleuser}>
        <input type='text' placeholder='Search User Here' value={query} onChange={handleonchange}/>
        <button type='submit' style={{height:'30px'}}>
          Search
        </button>
      </form>
    </div>
  )
}
