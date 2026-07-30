import AppointmentForm from "@/components/AppointmentForm";
import PeriodSection from "@/components/PeriodSection";
import { prisma } from "@/lib/prisma";
import { groupAppointmentsByPeriod } from "@/utils/appointments";
import { APPOINTMENTS } from "@/utils/mock-data";

export default async function Home() {
  const appointments = await prisma.appointment.findMany();
  console.log(appointments);
  const periods = groupAppointmentsByPeriod(APPOINTMENTS);

  return (
    <div className="bg-background-primary p-6 gap-4 flex flex-col flex-1">
      <header className="flex flex-row justify-between mb-8">
        <div className="flex-1">
          <h1 className="text-title-size text-content-primary text-para">
            Sua agenda
          </h1>
          <p className="text-paragraph-medium-size text-content-secondary">
            Aqui você pode ver todos os clientes e serviços agendados para hoje.
          </p>
        </div>
      </header>
      <div className="flex flex-col gap-4 pn-24 md:pd-0">
        {periods.map((period) => (
          <PeriodSection key={period.type} period={period} />
        ))}
      </div>

      <div className="fixed left-0 right-0 bottom-0 flex justify-center py-4.5  px-6 bg-background-tertiary md:bottom-6 md:right-6  md:left-auto md-top-auto md:w-auto md:bg-transparent md:p-0">
        <AppointmentForm />
      </div>
    </div>
  );
}
