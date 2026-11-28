import { useNavigate } from "react-router";
import { useSelector } from "react-redux";
import { useDashboardData } from "../../hooks/useDashboardData.js";
import DashboardHeader from "../components/DashboardHeader.jsx";
import DashboardStats from "../components/DashboardStats.jsx";
import DashboardTasks from "../components/DashboardTasks.jsx";
import TaskProgress from "../components/TaskProgress.jsx";

const Home = () => {
  const employee = useSelector((state) => state.auth.employee);
  const isAdmin = employee?.role === "admin";
  const navigate = useNavigate();
  const data = useDashboardData(isAdmin);

  const taskPage = isAdmin ? "/home/task" : "/home/myTask";

  return (
    <main className="min-h-full bg-[var(--bg-main)] p-4 text-[var(--text-primary)] sm:p-6 lg:p-8">
      <div className="mx-auto max-w-7xl space-y-7">
        <DashboardHeader employee={employee} />

        <DashboardStats isAdmin={isAdmin} data={data} />

        <div className="grid gap-6 xl:grid-cols-[minmax(0,1.6fr)_minmax(300px,0.8fr)]">
          <DashboardTasks
            taskList={data.taskList}
            onOpenTasks={() => navigate(taskPage)}
          />
          <TaskProgress
            analytics={data.taskAnalytics.data}
            isPending={data.taskAnalytics.isPending}
            onOpenTasks={() => navigate(taskPage)}
          />
        </div>

      </div>
    </main>
  );
};

export default Home;
