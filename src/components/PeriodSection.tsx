import { AppointmentPeriod } from "@/types/appointment";
import { Cloud, Moon, Sun } from "lucide-react";
import React from "react";
import AppointmentCard from "./AppointmentCard";

const periodIcons = {
  morning: <Sun className="text-accent-blue" />,
  afternoon: <Cloud className="text-accent-orange" />,
  evening: <Moon className="text-accent-yellow" />,
};

type PeriodSectionProps = {
  period: AppointmentPeriod;
};

const PeriodSection: React.FC<PeriodSectionProps> = ({ period }) => {
  return (
    <section className=" bg-background-tertiary rounded-xl">
      <div className="flex items-center px-5 py-3 justify-between border-b border-[#2e2c30]">
        <div className="flex flex-row gap-3">
          {periodIcons[period.type]}
          <h2 className="text-label-large-size text-content-primary">
            {period.title}
          </h2>
        </div>
        <span className="text-label-large-size text-content-secondary">
          {period.timeRange}
        </span>
      </div>
      {period.appointment.length > 0 ? (
        <div className="px-5">
          <div>
            {period.appointment.map((appointment, index) => (
              <AppointmentCard
                key={index}
                appointment={appointment}
                isFirstInSection={index === 0}
              />
            ))}
          </div>
        </div>
      ) : (
        <div className="p-5">
          <p className="text-paragraph-small-size text-content-secondary">
            Nenhum agendamento para este periodo
          </p>
        </div>
      )}
    </section>
  );
};

export default PeriodSection;
