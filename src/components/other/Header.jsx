import React from 'react'

const Header = ({ data, changeUser }) => {

  const logOutUser = () => {
    localStorage.setItem('loggedInUser', '')
    changeUser('')
  }

  const role = data?.role || 'employee'

  return (
    <div className="flex items-center justify-between mb-8">
      

      <div>
        <h1 className="text-2xl font-medium text-gray-300">
          Welcome back,
        </h1>

        <div className="flex items-center gap-3 mt-1">
          <span className="text-3xl font-semibold text-white">
            {role === 'admin' ? 'Admin' : data?.firstName}
          </span>

          <span
            className={`
              px-3 py-1 text-sm rounded-full font-medium
              ${role === 'admin'
                ? 'bg-red-500/20 text-red-400 border border-red-500/30'
                : 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
              }
            `}
          >
            {role === 'admin' ? 'ADMIN' : 'EMPLOYEE'}
          </span>
        </div>
      </div>

 
      <button
        onClick={logOutUser}
        className="
          bg-red-600
          px-5 py-2
          rounded-md
          text-white
          font-medium
          hover:bg-red-700
          transition
        "
      >
        Log Out
      </button>
    </div>
  )
}

export default Header
