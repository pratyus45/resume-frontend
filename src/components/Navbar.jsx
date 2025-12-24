import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux' // Add these imports
import { logout } from '../app/features/authSlice' // Add this import

const Navbar = () => {
    const dispatch = useDispatch() // Add this
    const navigate = useNavigate()
    
    // Get user from Redux instead of hardcoding
    const { user } = useSelector((state) => state.auth)

    const logoutUser = () => {
        dispatch(logout()) // Clear Redux state
        navigate('/')
    }

    return (
        <div className='shadow bg-white'>
            <nav className='flex items-center justify-between max-w-7xl mx-auto px-4 py-3.5 text-slate-800 transition-all'>
                <Link to='/'>
                    <img src="/logo.svg" alt="logo" className="h-11 w-auto" />
                </Link>

                <div className='flex items-center gap-4 text-sm'>
                    {/* Show actual user name from Redux */}
                    {user && <p className='max-sm:hidden'>Hi, {user?.name}</p>}

                    <button 
                        onClick={logoutUser} 
                        className='bg-white hover:bg-slate-50 border border-gray-300 px-7 py-1.5 rounded-full active:scale-95 transition-all'
                    >
                        Logout
                    </button>
                </div>
            </nav>
        </div>
    )
}

export default Navbar