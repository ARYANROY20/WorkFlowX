

const employees = [
  {
    id: 1,
    firstName: "Aman",
    email: "employee1@example.com",
    password: "123",
    taskCounts: {
      active: 2,
      newTask: 1,
      completed: 1,
      failed: 0
    },
    tasks: [
      {
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        taskTitle: "Create dashboard UI",
        taskDescription: "Design user dashboard layout",
        taskDate: "2026-01-15",
        category: "UI/UX"
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskTitle: "Requirement discussion",
        taskDescription: "Discuss feature scope with product team",
        taskDate: "2026-01-11",
        category: "Meeting"
      },
      {
        active: true,
        newTask: false,
        completed: false,
        failed: false,
        taskTitle: "API integration",
        taskDescription: "Integrate backend APIs",
        taskDate: "2026-01-17",
        category: "Development"
      }
    ]
  },
  {
    id: 2,
    firstName: "Pooja",
    email: "employee2@example.com",
    password: "123",
    taskCounts: {
      active: 1,
      newTask: 0,
      completed: 1,
      failed: 0
    },
    tasks: [
      {
        active: true,
        newTask: false,
        completed: false,
        failed: false,
        taskTitle: "Server monitoring",
        taskDescription: "Monitor server health and logs",
        taskDate: "2026-01-16",
        category: "Infrastructure"
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskTitle: "Schema design",
        taskDescription: "Finalize database schema",
        taskDate: "2026-01-10",
        category: "Database"
      }
    ]
  },
  {
    id: 3,
    firstName: "Vikram",
    email: "employee3@example.com",
    password: "123",
    taskCounts: {
      active: 2,
      newTask: 1,
      completed: 1,
      failed: 0
    },
    tasks: [
      {
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        taskTitle: "Sprint planning",
        taskDescription: "Plan tasks for next sprint",
        taskDate: "2026-01-18",
        category: "Planning"
      },
      {
        active: true,
        newTask: false,
        completed: false,
        failed: false,
        taskTitle: "Refactor code",
        taskDescription: "Improve code readability and structure",
        taskDate: "2026-01-16",
        category: "Development"
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskTitle: "Regression testing",
        taskDescription: "Test old features after update",
        taskDate: "2026-01-12",
        category: "QA"
      }
    ]
  },
  {
    id: 4,
    firstName: "Anjali",
    email: "employee4@example.com",
    password: "123",
    taskCounts: {
      active: 2,
      newTask: 1,
      completed: 0,
      failed: 0
    },
    tasks: [
      {
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        taskTitle: "Prepare user guide",
        taskDescription: "Create user manual for new release",
        taskDate: "2026-01-18",
        category: "Documentation"
      },
      {
        active: true,
        newTask: false,
        completed: false,
        failed: false,
        taskTitle: "Automation setup",
        taskDescription: "Set up automated deployment workflow",
        taskDate: "2026-01-15",
        category: "DevOps"
      }
    ]
  },
  {
    id: 5,
    firstName: "Rahul",
    email: "employee5@example.com",
    password: "123",
    taskCounts: {
      active: 2,
      newTask: 1,
      completed: 1,
      failed: 0
    },
    tasks: [
      {
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        taskTitle: "Improve UX flow",
        taskDescription: "Enhance onboarding experience",
        taskDate: "2026-01-19",
        category: "UX"
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskTitle: "Production release",
        taskDescription: "Release stable version to production",
        taskDate: "2026-01-13",
        category: "Deployment"
      },
      {
        active: true,
        newTask: false,
        completed: false,
        failed: false,
        taskTitle: "Customer follow-up",
        taskDescription: "Follow up with key customers",
        taskDate: "2026-01-17",
        category: "Support"
      }
    ]
  }
];


const admin = [
  {
    id: 1,
    email: "admin@me.com",
    password: "123"
  }
];


export const setLocalStorage=()=>{
    localStorage.setItem('employees',JSON.stringify(employees))
    localStorage.setItem('admin',JSON.stringify(admin))
}

export const getLocalStorage=()=>{
   const employees= JSON.parse(localStorage.getItem('employees'))
   const admin= JSON.parse(localStorage.getItem('admin'))

   return {employees,admin}
}