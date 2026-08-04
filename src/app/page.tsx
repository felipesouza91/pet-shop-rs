import AppointmentForm from "@/components/AppointmentForm";
import DatePicker from "@/components/DatePicker";
import PeriodSection from "@/components/PeriodSection";
import { Button } from "@/components/ui/button";
import { prisma } from "@/lib/prisma";
import { groupAppointmentsByPeriod } from "@/utils/appointments";
import { endOfDay, parseISO, startOfDay } from "date-fns";
type SearchParams = Promise<{ date?: string }>;

type HomeProps = {
  searchParams: SearchParams;
};

export default async function Home({ searchParams }: HomeProps) {
  const { date } = await searchParams;
  const selectedDate = date ? parseISO(date) : new Date();
  const appointments = await prisma.appointment.findMany({
    where: {
      scheduleAt: {
        gte: startOfDay(selectedDate),
        lte: endOfDay(selectedDate),
      },
    },
    orderBy: {
      scheduleAt: "asc",
    },
  });

  const periods = groupAppointmentsByPeriod(appointments);

  return (
    <div className="bg-background-primary p-6 gap-4 flex flex-col flex-1">
      <div className="flex flex-col items-start mb-8 gap-4 md:flex-row md:items-center  justify-between  md:gap-4">
        <div className="flex-1">
          <h1 className="text-title-size text-content-primary text-para">
            Sua agenda
          </h1>
          <p className="text-paragraph-medium-size text-content-secondary">
            Aqui você pode ver todos os clientes e serviços agendados para hoje.
          </p>
        </div>
        <DatePicker />
      </div>
      <div className="flex flex-col gap-4 pn-24 md:pd-0 mb-20">
        {periods.map((period) => (
          <PeriodSection key={period.type} period={period} />
        ))}
      </div>

      <div className="fixed left-0 right-0 bottom-0 flex justify-center py-4.5  px-6 bg-background-tertiary md:bottom-6 md:right-6  md:left-auto md-top-auto md:w-auto md:bg-transparent md:p-0">
        <AppointmentForm>
          <Button variant="brand">Novo Agendamento</Button>
        </AppointmentForm>
      </div>
    </div>
  );
}
