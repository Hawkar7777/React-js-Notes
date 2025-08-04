import { Navigate, Outlet } from "react-router-dom";
import SidebarLink from "./UI/SideBarLink";
import { RiDashboard3Fill, RiProgress3Line, RiTodoLine } from "react-icons/ri";
import { CiCircleCheck } from "react-icons/ci";
import { GrTask } from "react-icons/gr";
import { FaRegTrashAlt } from "react-icons/fa";
import { VscPassFilled } from "react-icons/vsc";
import { CgBell, CgSearch } from "react-icons/cg";
import Input from "./UI/Input";
import UserInfo from "./UI/UserInfo";

function Home() {
  return (
    <>
      <Navigate replace to="dashboard" />
      <section className="h-screen bg-stone-50">
        <div className="grid h-full pb-10 grid-cols-[300px_1fr] grid-rows-[auto_1fr] gap-3">
          <header className="bg-stone-50 col-span-full py-4 px-6 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="px-2 py-2 rounded-full bg-blue-500">
                <VscPassFilled className="text-[2rem] text-stone-50" />
              </span>
              <h2 className="text-[2.2rem] font-medium capitalize">task me</h2>
            </div>

            <div className="flex w-[40rem] bg-stone-200 items-center gap-3 rounded-full px-2">
              <CgSearch className="text-[2rem]" />
              <Input
                className="bg-transparent focus:ring-0 focus:ring-transparent focus:ring-offset-0 font-normal w-full"
                placeholder="search..."
              />
            </div>

            <div className="flex items-center gap-5">
              <div className="relative inline-block">
                <CgBell className="cursor-pointer text-[2.4rem]" />
                <span className="absolute top-0 right-0 block h-2 w-2 bg-red-500 rounded-full"></span>
              </div>

              <UserInfo>
                <div className="relative">
                  <span className="rounded-full px-4 py-4 bg-blue-600 text-white ">
                    CA
                  </span>
                </div>
              </UserInfo>
            </div>
          </header>

          <aside className="bg-stone-50 px-6 py-3 flex flex-col gap-6">
            <SidebarLink
              to="dashboard"
              icon={RiDashboard3Fill}
              label="dashboard"
            />
            <SidebarLink to="tasks" icon={GrTask} label="tasks" />
            <SidebarLink to="to-dos" icon={RiTodoLine} label="to dos" />
            <SidebarLink
              to="completed"
              icon={CiCircleCheck}
              label="completed"
            />
            <SidebarLink
              to="in-progress"
              icon={RiProgress3Line}
              label="in progress"
            />
            <SidebarLink to="trash" icon={FaRegTrashAlt} label="trash" />
          </aside>

          <div className="bg-stone-200 ">
            {/* This is where child routes will render */}
            <Outlet />
          </div>
        </div>
      </section>
    </>
  );
}

export default Home;
