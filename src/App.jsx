import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import './assets/card.css'
import CardList from './Components/CardList'
import SearchUser from './Components/SearchUser'
import axios from 'axios'
import Userdata from './Components/Userdata'
function App() {
  const [user,setUser] = useState([])
const fetchUser= async(username)=>{
  try {
    const res= await axios.get(`https://api.github.com/users/${username}`)
    setUser(res.data)
     
     
  } catch (error) {
    console.log(error);
    
  }
  
}
console.log(user);
 
  return (
    <>
    <h2>User Details</h2>
    <SearchUser onSearch={fetchUser} />
    
    {user==''? <CardList/> : <div>
    <center>
         {/* {user.map()} */}
      <div className='profile-data' >
        <img src={user.avatar_url} alt={user.login}/>
        <div className='profile-details'>
            <h2>UserName: {user.login}</h2>
            <h2>ID : {user.id}</h2>
            <h3><a href={user.html_url} target='_blank'>See Repository</a></h3>
        </div>
      </div>
      </center>
    </div>}

    
  
     
    </>
  )
}

export default App
