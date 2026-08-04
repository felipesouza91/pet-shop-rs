import { Appointment as AppointmentPrisma } from "@/generated/prisma/client";
import {
  Appointment,
  AppointmentPeriod,
  AppointmentPeriodDay,
} from "@/types/appointment";

export function calculatePeriod(hour: number) {
  const isMorning = hour >= 9 && hour < 12;
  const isAfternoon = hour >= 13 && hour < 18;
  const isEvening = hour >= 19 && hour < 21;
  return {
    isAfternoon,
    isEvening,
    isMorning,
  };
}

export const getPeriod = (hour: number): AppointmentPeriodDay => {
  if (hour >= 9 && hour < 12) return "morning";
  else if (hour >= 13 && hour <= 18) return "afternoon";
  return "evening";
};

export function groupAppointmentsByPeriod(
  appointments: AppointmentPrisma[],
): AppointmentPeriod[] {
  const transformedAppointments: Appointment[] = appointments.map((data) => ({
    ...data,
    time: data.scheduleAt.toLocaleTimeString("pt-BR", {
      hour: "2-digit",
      minute: "2-digit",
    }),
    service: data.description,
    period: getPeriod(data.scheduleAt.getHours()),
  }));

  const morningAppointments = transformedAppointments.filter(
    (appointment) => appointment.period === "morning",
  );
  const afternoonAppointments = transformedAppointments.filter(
    (appointment) => appointment.period === "afternoon",
  );
  const eveningAppointments = transformedAppointments.filter(
    (appointment) => appointment.period === "evening",
  );

  return [
    {
      title: "Manhã",
      type: "morning",
      timeRange: "09h-12h",
      appointment: morningAppointments,
    },
    {
      title: "Tarde",
      type: "afternoon",
      timeRange: "13h-18h",
      appointment: afternoonAppointments,
    },
    {
      title: "Noite",
      type: "evening",
      timeRange: "19h-21h",
      appointment: eveningAppointments,
    },
  ];
}
