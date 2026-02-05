import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";
import type { FC, ReactElement } from "react";

export const UserProfile: FC<{ firstName?: string }> = (
  props
): ReactElement => {
  const { firstName = "John" } = props;
  return (
    <div className='flex flex-col items-center w-full pt-4'>
      <Avatar className='w-20 h-20 mb-4'>
        <AvatarImage src='' alt='John' />
        <AvatarFallback
          className={cn(
            "text-2xl text-white font-semibold bg-violet-600 dark:bg-violet-600"
          )}
        >
          {firstName.slice(0, 1).toUpperCase()}
        </AvatarFallback>
      </Avatar>
      <h4>Hello, {firstName}</h4>
    </div>
  );
};
