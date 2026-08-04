"use server";
import { prisma } from "@/lib/prisma";
import { calculatePeriod } from "@/utils/appointments";
import { toZonedTime } from "date-fns-tz";
import { revalidatePath } from "next/cache";
import * as zod from "zod";
const appointmentSchema = zod.object({
  tutorName: zod.string(),
  petName: zod.string(),
  phone: zod.string(),
  description: zod.string(),
  scheduleAt: zod.date(),
});

type AppointmentData = zod.infer<typeof appointmentSchema>;

export async function createAppointment(data: AppointmentData) {
  try {
    const parsedData = appointmentSchema.parse(data);
    const { scheduleAt } = parsedData;
    const formateDate = toZonedTime(scheduleAt, "America/Sao_Paulo");
    console.log(formateDate);
    const hour = formateDate.getHours();
    const { isAfternoon, isEvening, isMorning } = calculatePeriod(Number(hour));

    if (!isMorning && !isAfternoon && !isEvening) {
      return {
        error:
          "Agendamentos so podem ser feitos entre 9h e 12h, 13h e 18h ou 19h e 21h",
      };
    }
    const existingAppointment = await prisma.appointment.findFirst({
      where: {
        scheduleAt,
      },
    });

    if (existingAppointment) {
      return {
        error: "Ja existe um agendamento nesse horario",
      };
    }
    await prisma.appointment.create({ data: { ...parsedData } });
    revalidatePath("/");
  } catch (error) {
    console.error("Validation error:", error);
    return {
      error: "Erro ao salvar o agendamento",
    };
  }
}

export async function updateAppointment(id: string, data: AppointmentData) {
  try {
    const parsedData = appointmentSchema.parse(data);

    const appointExists = await prisma.appointment.findFirst({
      where: {
        id,
      },
    });

    if (!appointExists) {
      return {
        error: "Agendamento não encontrado",
      };
    }

    const { scheduleAt } = parsedData;
    const formateDate = toZonedTime(scheduleAt, "America/Sao_Paulo");
    console.log(formateDate);

    const hour = formateDate.getHours();
    const { isAfternoon, isEvening, isMorning } = calculatePeriod(Number(hour));
    if (!isMorning && !isAfternoon && !isEvening) {
      return {
        error:
          "Agendamentos so podem ser feitos entre 9h e 12h, 13h e 18h ou 19h e 21h",
      };
    }
    const existingAppointment = await prisma.appointment.findFirst({
      where: {
        scheduleAt,
        id: {
          not: id,
        },
      },
    });
    if (existingAppointment) {
      return {
        error: "Ja existe um agendamento nesse horario",
      };
    }
    await prisma.appointment.update({
      where: { id },
      data: { ...parsedData },
    });
    revalidatePath("/");
  } catch (error) {
    console.error("Validation error:", error);
    return {
      error: "Erro ao atualizar o agendamento",
    };
  }
}

export async function deleteAppointment(id: string) {
  try {
    await prisma.appointment.delete({
      where: { id },
    });
    revalidatePath("/");
  } catch (error) {
    console.error("Error deleting appointment:", error);
    return {
      error: "Erro ao remover o agendamento",
    };
  }
}
