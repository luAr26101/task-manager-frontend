import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { useUpdateTask } from "@/hooks/useUpdateTask.hook";
import type { ITask } from "@/types/task.interface";
import { useQueryClient } from "@tanstack/react-query";
import { useState, type FC, type ReactElement } from "react";

export const Task: FC<ITask> = (props: ITask): ReactElement => {
  const { title, description, priority, dueDate, status, _id } = props;
  const queryClient = useQueryClient();
  const [progress, setProgress] = useState(status === "inProgress");

  const { mutate } = useUpdateTask();

  const formattedDate = new Date(dueDate).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

  function handleProgress(value: boolean) {
    setProgress(value);
    if (_id) {
      mutate({ _id, status: value ? "inProgress" : "todo" });
    }
    queryClient.invalidateQueries({
      queryKey: ["fetchTasks"],
      refetchType: "all",
    });
  }

  function handleTaskCompleted() {
    if (_id) {
      mutate({ _id, status: "completed" });
    }
    queryClient.invalidateQueries({
      queryKey: ["fetchTasks"],
      refetchType: "all",
    });
  }

  return (
    <Card className='w-full mb-8'>
      <CardHeader className='flex items-center justify-between'>
        <CardTitle className='basis-2/3'>{title}</CardTitle>
        <div>
          <Badge variant='outline' className='mr-2'>
            {formattedDate}
          </Badge>
          {priority === "normal" && (
            <Badge className='bg-sky-800' variant='outline'>
              {priority}
            </Badge>
          )}

          {priority === "high" && (
            <Badge className='bg-red-500' variant='outline'>
              {priority}
            </Badge>
          )}

          {priority === "low" && (
            <Badge className='bg-green-500' variant='outline'>
              {priority}
            </Badge>
          )}
        </div>
      </CardHeader>
      <CardContent>
        <p>{description}</p>
      </CardContent>
      <CardFooter className='flex items-center justify-between'>
        <div className='flex items-center space-x-2'>
          <Switch
            id='in-progress'
            checked={progress}
            onCheckedChange={handleProgress}
          />
          <Label className='ml-4' htmlFor='in-progress'>
            In Progress
          </Label>
        </div>
        <Button onClick={handleTaskCompleted}>Completed</Button>
      </CardFooter>
    </Card>
  );
};
