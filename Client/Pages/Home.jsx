import React, { useEffect, useState } from 'react'
import { Shop } from '../components'
import '../src/style/home.css'
import { useNavigate } from 'react-router-dom'
function Home() {


  const [HotelInloggned, setHotelInloggned] = useState(localStorage.getItem('HotelInloggned') || false)
  const navigate = useNavigate()
  useEffect(() => {
    if (HotelInloggned) {
      navigate('/hotel')
    }
  }, [HotelInloggned])

  return (
    <>
      <div className='container'>
        <div>
          <h1>
            Be The Fastest <br /> In Delivering <br /> Your Food
          </h1>
        </div>
        <div className='hotel_home_img'>
          <img src="./store.png" alt="" />
        </div>
      </div>
      <div className='search_field'>
        <input type="text" /> <button>Search</button>
      </div>
      <Shop />
    </>
  )
}

export default Home
