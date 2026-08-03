"use server";
import { prisma } from "@/lib/prisma";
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
    const hour = scheduleAt.getHours();
    const isMorning = hour >= 9 && hour < 12;
    const isAfternoon = hour >= 13 && hour < 18;
    const isEvening = hour >= 19 && hour < 21;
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
    const hour = scheduleAt.getHours();
    const isMorning = hour >= 9 && hour < 12;
    const isAfternoon = hour >= 13 && hour < 18;
    const isEvening = hour >= 19 && hour < 21;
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
