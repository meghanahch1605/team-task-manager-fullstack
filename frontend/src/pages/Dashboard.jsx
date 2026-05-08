import { useEffect, useState } from "react";
import API from "../services/api";

function Dashboard() {

  const [projects, setProjects] = useState([]);
  const [tasks, setTasks] = useState([]);

  useEffect(() => {

    fetchProjects();
    fetchTasks();

  }, []);

  const fetchProjects = async () => {

    try {
        const response = await API.get("projects/");

      setProjects(response.data);

    } catch (error) {

      console.log(error);
    }
  };

  const fetchTasks = async () => {

    try {

      const response = await API.get("tasks/");

      setTasks(response.data);
      } catch (error) {

      console.log(error);
    }
  };

  const logout = () => {

    localStorage.removeItem("token");

    window.location.reload();
  };

  return (

    <div className="min-h-screen bg-slate-950 text-white">

      <div className="bg-slate-900 border-b border-slate-800 px-8 py-5 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">
            Team Task Manager
          </h1>

          <p className="text-slate-400 mt-1">
            Admin Dashboard
          </p>
        </div>

        <button
          onClick={logout}
          className="bg-red-500 hover:bg-red-600 px-5 py-2 rounded-xl font-semibold"
        >
          Logout
        </button>

      </div>
      <div className="p-8 grid grid-cols-1 md:grid-cols-3 gap-6">

        <div className="bg-slate-900 rounded-3xl p-6 border border-slate-800 shadow-xl">

          <h2 className="text-slate-400 text-lg mb-2">
            Total Projects
          </h2>

          <h1 className="text-5xl font-bold text-cyan-400">
            {projects.length}
          </h1>

        </div>

        <div className="bg-slate-900 rounded-3xl p-6 border border-slate-800 shadow-xl">

          <h2 className="text-slate-400 text-lg mb-2">
            Total Tasks
          </h2>
           <h1 className="text-5xl font-bold text-purple-400">
            {tasks.length}
          </h1>

        </div>

        <div className="bg-slate-900 rounded-3xl p-6 border border-slate-800 shadow-xl">

          <h2 className="text-slate-400 text-lg mb-2">
            In Progress
          </h2>

          <h1 className="text-5xl font-bold text-yellow-400">
            {
              tasks.filter(
                (task) => task.status === "IN_PROGRESS"
              ).length
            }
          </h1>
          </div>

      </div>

      <div className="px-8 pb-8 grid grid-cols-1 lg:grid-cols-2 gap-8">

        <div className="bg-slate-900 rounded-3xl p-6 border border-slate-800 shadow-xl">

          <h2 className="text-2xl font-bold mb-6">
            Projects
          </h2>

          {
            projects.map((project) => (

              <div
                key={project.id}
                className="bg-slate-800 p-4 rounded-2xl mb-4"
              >
                <h3 className="text-xl font-semibold text-cyan-400">
                  {project.name}
                </h3>

                <p className="text-slate-300 mt-2">
                  {project.description}
                </p>

              </div>
            ))
          }

        </div>

        <div className="bg-slate-900 rounded-3xl p-6 border border-slate-800 shadow-xl">

          <h2 className="text-2xl font-bold mb-6">
            Tasks
            </h2>

          {
            tasks.map((task) => (

              <div
                key={task.id}
                className="bg-slate-800 p-4 rounded-2xl mb-4"
              >

                <div className="flex items-center justify-between">

                  <h3 className="text-lg font-semibold">
                    {task.title}
                  </h3>

                  <span className="bg-cyan-500 text-black px-3 py-1 rounded-full text-sm font-bold">
                    {task.status}
                    </span>

                </div>

                <p className="text-slate-300 mt-3">
                  {task.description}
                </p>

                <p className="text-sm text-slate-400 mt-3">
                  Due Date: {task.due_date}
                </p>

              </div>
            ))
          }

        </div>

      </div>
       </div>
  );
}

export default Dashboard;

