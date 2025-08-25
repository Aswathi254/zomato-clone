import React from 'react'
import axios from 'axios'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const Authorization = ({setToken}) => {
    const [username,setUsername] = useState('')
    const [password,setPassword] = useState('')
    const [isLogin,setIsLogin] = useState(true)

    const navigate=useNavigate();

    const handleSubmit = async ()=>{
        const endpoint = isLogin ? 'login' : 'register';
        try{

            const res=await axios.post(`http://localhost:3001/routes/${endpoint}`,{
                username,
                password,
            })
            if (res.data.token) setToken(res.data.token)
            alert(res.data.message || 'Success')
        }catch(err){
            alert(err.response?.data?.error || 'Error')
        }

        if(username==="admin" && password==="asw@123"){
          navigate("/AdminDashboard")
        }else{
          navigate("/")
        }
    }

  return (
    <div style={{
    backgroundImage: 'url("home.png")',
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    height: '680px',
    width: '100%',
  }}
>
      <div className="flex justify-center">
      <h2>
        {isLogin ? 'Login':'Register'}
      </h2>
      </div>
      <div className="flex justify-center">
      <input type="text"value={username}onChange={(e)=>setUsername(e.target.value)}placeholder='Username'style={{ border: '1px solid #ccc',width: '200px',
    borderRadius: '4px',padding: '8px',marginBottom: '20px' }}
/> <br/></div>
<div className="flex justify-center">
      <input type="password"value={password}onChange={(e)=>setPassword(e.target.value)}placeholder='Password'style={{ border: '1px solid #ccc',width: '200px',
    borderRadius: '4px',padding: '8px',marginBottom: '20px' }}
/> <br/></div>
<div className="flex justify-center">
      <button onClick={handleSubmit}style={{ padding: '8px 16px',border: '1px solid #007bff',backgroundColor: '#007bff',color: '#fff',borderRadius: '4px',marginBottom: '20px',marginRight: '10px' }}>{isLogin ? 'Login':'Register'}</button>
      <button onClick={()=>setIsLogin(!isLogin)} style={{ padding: '8px 16px',border: '1px solid #007bff',backgroundColor: '#007bff',color: '#fff',borderRadius: '4px',marginBottom: '20px' }}>Switch to {isLogin ? 'Register':'Login'}</button>
      </div>
    </div>
  )
}

export default Authorization
