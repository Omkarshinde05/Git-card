import React from 'react'

export default function Userdata({Datauser}) {
    
  return (
    <div>
       {DAtA.map((profile,index)=>
      <div className='profile-data' key={index}>
        <img src={profile.avatar_url} alt={profile.login}/>
        <div className='profile-details'>
            <h2>UserName: {profile.login}</h2>
            <h2>ID : {profile.id}</h2>
            <h3><a href={profile.html_url} target='_blank'>See Repository</a></h3>
        </div>
      </div>)}
    </div>
  )
}
