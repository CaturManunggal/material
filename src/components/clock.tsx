"use client";

import { cn } from "@/lib/utils";
import { useEffect, useState } from "react";

type ClockProps = React.ComponentProps<"p">;

export const Clock = (props: ClockProps) => {
  const [dateTime, setDateTime] = useState("");

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();

      const day = String(now.getDate()).padStart(2, "0");
      const month = String(now.getMonth() + 1).padStart(2, "0");
      const year = now.getFullYear();

      const hours = String(now.getHours()).padStart(2, "0");
      const minutes = String(now.getMinutes()).padStart(2, "0");

      setDateTime(`${day}-${month}-${year}, ${hours}:${minutes}`);
    };

    updateTime(); // set pertama kali
    const interval = setInterval(updateTime, 1000); // update tiap detik

    return () => clearInterval(interval);
  }, []);

  return (
    <p className={cn(props.className)} {...props}>
      {dateTime}
    </p>
  );
};
