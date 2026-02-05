import type { ITaskCounter } from "@/types/tasksCounter.interface";
import type { FC, ReactElement } from "react";

export const TasksCounter: FC<ITaskCounter> = (props): ReactElement => {
  const { status, count } = props;
  return (
    <div className='flex flex-col items-center justify-center gap-4'>
      <div
        className={`p-6 border-4 ${status === "todo" && "border-red-500"} ${
          status === "inProgress" && "border-yellow-500"
        } ${
          status === "completed" && "border-green-500"
        } border-solid rounded-full`}
      >
        <div className='inline-flex items-center justify-center text-3xl text-white min-w-10 min-h-10'>
          {count}
        </div>
      </div>
      <div className='text-xl text-center text-white'>
        {status == "todo" && "Todo"} {status === "inProgress" && "In-Progress"}{" "}
        {status === "completed" && "Completed"}
      </div>
    </div>
  );
};
