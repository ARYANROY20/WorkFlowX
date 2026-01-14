import React, { useState } from 'react'

const Login = ({ handleLogin }) => {

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const submitHandler = (e) => {
    e.preventDefault()
    handleLogin(email, password)
    setEmail('')
    setPassword('')
  }

  return (
    <div className="h-screen w-screen flex items-center justify-center bg-[#1C1C1C]">
      
      <div className="w-105 rounded-xl bg-[#111] p-10 border border-emerald-500 shadow-xl">
        
        {/* App Branding */}
        <h1 className="text-3xl font-semibold text-center text-white mb-1">
          WorkFlowX
        </h1>
        <p className="text-center text-gray-400 mb-8">
          Employee Management System
        </p>

        <form
          onSubmit={submitHandler}
          className="flex flex-col"
        >
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            type="email"
            placeholder="Email address"
            className="
              mb-4
              w-full
              rounded-md
              border border-gray-600
              bg-transparent
              px-4 py-2
              text-white
              outline-none
              focus:border-emerald-500
              transition
            "
          />

          <input
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            type="password"
            placeholder="Password"
            className="
              mb-6
              w-full
              rounded-md
              border border-gray-600
              bg-transparent
              px-4 py-2
              text-white
              outline-none
              focus:border-emerald-500
              transition
            "
          />

          <button
            type="submit"
            className="
              w-full
              rounded-md
              bg-emerald-600
              py-2
              text-lg
              font-semibold
              text-white
              hover:bg-emerald-700
              transition
            "
          >
            Log In
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-gray-500">
          Secure access for Admin & Employees
        </p>
      </div>
    </div>
  )
}

export default Login
