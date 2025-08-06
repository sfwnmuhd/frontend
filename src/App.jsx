import React from 'react'
import {BrowserRouter, Route, Routes} from 'react-router-dom'
import Dashboard from './pages/Dashboard'
import Asset from './pages/Asset'
import AddAsset from './pages/AddAsset'
import Login from './pages/Login'
import Navbar from './components/Navbar'
import SideBar from './components/SideBar'
const App = () => {
  return (
    <BrowserRouter>

    <div className="flex">

      <SideBar/>
        <div className='flex flex-col flex-grow'>
          <Navbar/>
          <div className='p-4'>
            <Routes>
              <Route path='/' element={<Dashboard/>}/>
              <Route path='/assets' element={<Asset/>}/>
              <Route path='/add-asset' element={<AddAsset/>}/>
              <Route path='/login' element={<Login/>}/>
            </Routes>
          </div>
        </div>  
    </div>
    
    
    </BrowserRouter>
  )
}

export default App
