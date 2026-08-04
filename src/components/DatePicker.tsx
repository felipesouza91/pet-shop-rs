"use client";

import { addDays, format, parse } from "date-fns";
import {
  Calendar as CalendarIcon,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import React, { useCallback, useEffect, useState } from "react";
import { Button } from "./ui/button";
import { Calendar } from "./ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover";

const DatePicker: React.FC = () => {
  const router = useRouter();
  const pathName = usePathname();
  const searchParams = useSearchParams();
  const dateParams = searchParams.get("date");

  const getInitialDate = useCallback(() => {
    if (dateParams) {
      return parse(dateParams, "yyyy-MM-dd", new Date());
    }
    return new Date();
  }, [dateParams]);

  const [selectDate, setSelectDate] = useState(getInitialDate);
  const [isCalendarOpen, setIsCalendarOpen] = useState(false);

  function manageDays(value: number) {
    const tempDate = addDays(selectDate, value);
    setSelectDate(tempDate);
    if (!dateParams) {
      router.push(`${pathName}?date=${format(tempDate, "yyyy-MM-dd")}`);
    }
  }

  useEffect(() => {
    if (dateParams) {
      router.push(`${pathName}?date=${format(selectDate, "yyyy-MM-dd")}`);
    }
  }, [pathName, router, selectDate]);

  return (
    <div className="flex items-center gap-2">
      <Button variant="outline" size="icon" onClick={() => manageDays(-1)}>
        <ChevronLeft size={16} />
      </Button>
      <Popover open={isCalendarOpen} onOpenChange={setIsCalendarOpen}>
        <PopoverTrigger
          render={
            <Button
              variant="outline"
              className="w-min[180px] h-9 justify-between text-left font-normal bg-transparent border-border-primary text-content-primary hover:bg-background-tertiary hover:border-border-secondary hover:text-content-primary focus-visible:ring-offset-0 focus-visible:ring-1 focus-visible:ring-border-brand focus:border-border-brand focus-visible:border-border-brand"
            >
              <div className="flex flex-row gap-2 items-center">
                <CalendarIcon className="size-4 text-content-brand" />
                {format(selectDate, "dd 'de' MMMM 'de' yyyy")}
              </div>
              <ChevronDown className="size-4 opacity-50" />
            </Button>
          }
        />
        <PopoverContent className="p-0 w-fit">
          <Calendar
            mode="single"
            selected={selectDate}
            onSelect={(data) => {
              setSelectDate(data as Date);
              setIsCalendarOpen(false);
            }}
          />
        </PopoverContent>
      </Popover>
      <Button variant="outline" size="icon" onClick={() => manageDays(1)}>
        <ChevronRight size={16} />
      </Button>
    </div>
  );
};

export default DatePicker;
