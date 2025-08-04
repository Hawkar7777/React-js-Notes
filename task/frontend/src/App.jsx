import { createBrowserRouter, RouterProvider, Outlet } from "react-router-dom";
import Login from "./Login";
import ProtectedRoute from "./ProtectedRoute";
import Home from "./Home";
import { useTask } from "./UI/Context";
import Error from "./UI/Error";
import Dashboard from "./UI/Dashboard";
import Tasks from "./UI/Tasks";
import Completed from "./UI/Completed";
import Inprogress from "./UI/Inprogress";
import Trash from "./UI/Trash";
import Todos from "./UI/Todos";

function App() {
  const { isAuthenticated } = useTask();

  const router = createBrowserRouter([
    { path: "/", element: <Login />, errorElement: <Error /> },
    {
      path: "/home",
      element: (
        <ProtectedRoute isAuthenticated={isAuthenticated}>
          <Home />
        </ProtectedRoute>
      ),
      errorElement: <Error />,
      children: [
        { path: "dashboard", element: <Dashboard /> },
        { path: "tasks", element: <Tasks /> },
        { path: "to-dos", element: <Todos /> },
        { path: "completed", element: <Completed /> },
        { path: "in-progress", element: <Inprogress /> },
        { path: "trash", element: <Trash /> },
      ],
    },
  ]);

  return (
    <RouterProvider router={router}>
      <div>
        <main>
          <Outlet />
        </main>
      </div>
    </RouterProvider>
  );
}

export default App;
