import React from 'react'
import Header from '../other/Header'
import TaskListNumbers from '../other/TaskListNumbers'
import TaskList from '../TaskList/TaskList'

const EmployeeDashboard = ({ changeUser, data }) => {

  return (
    <div className="min-h-screen bg-[#1C1C1C] p-10">
      <Header changeUser={changeUser} data={data} />

  
      <div className="mt-6">
        <TaskListNumbers data={data} />
      </div>

      <div className="mt-35">
        <TaskList data={data} />
      </div>
    </div>
  )
}

export default EmployeeDashboard
