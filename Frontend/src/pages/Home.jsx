import React from 'react'
import UserDashboard from '../components/userDashboard'
import OwnerDashboard from '../components/ownerDashboard'
import DeliveryBoyDashboard from '../components/deliveryBoyDashboard'
import { useSelector } from 'react-redux'

function Home() {
    const {userData}=useSelector(state=>state.user)
  return (
    <div className='w-[100vw] min-h-[100vh] flex flex-col items-center bg-[#fff9f6]'>
      {userData.role=="user"&&<UserDashboard/>}
      {userData.role=="owner"&&<OwnerDashboard/>}
      {userData.role=="deliveryBoy"&&<DeliveryBoyDashboard/>}
    </div>
  )
}

export default Home
