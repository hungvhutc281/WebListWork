import AddTask from "@/components/AddTask";
import DateTimeFilter from "@/components/DateTimeFilter";
import Footer from "@/components/Footer";
import {Header} from "@/components/Header";
import StatsAndFIlters from "@/components/StatsAndFIlters";
import TaskList from "@/components/TaskList";
import TaskListPagination from "@/components/TaskList.pagination";
import React from "react";

const HomePage = () => {
  return (
    <div className="container pt-8 mx-auto">
      <div className="min-h-screen w-full relative bg-white z-4">
        <h1 className="w-full max-w-2xl p-6 mx-auto space-y-6">
          {/* Header page */}
          <Header />

          {/* Add Task */}
          <AddTask />

          {/* Stats and Filters */}
          <StatsAndFIlters />

          {/* Task List */}  
          <TaskList />

          {/* pagination and filters Date */}
          <div className="flex flex-col items-center justify-center justify-between gap-6 sm:flex-row  ">
            <TaskListPagination />
            <DateTimeFilter />
          </div>

          {/* Footer */}
          <Footer />
        </h1>
        <div
          className="absolute inset-0 -z-10 pointer-events-none"
          style={{
            background: "#ffffff",
            backgroundImage: `
        radial-gradient(
          circle at top left,
          rgba(70, 130, 180, 0.5),
          transparent 70%
        )
      `,
            filter: "blur(80px)",
            backgroundRepeat: "no-repeat",
          }}
        />
        {/* Your Content/Components */}
      </div>
    </div>
  );
};

export default HomePage;
