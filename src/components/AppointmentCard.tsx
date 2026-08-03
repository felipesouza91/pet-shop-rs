"use client";
import { deleteAppointment } from "@/app/actions";
import { cn } from "@/lib/utils";
import { Appointment } from "@/types/appointment";
import { Loader2, Pen, Trash2 } from "lucide-react";
import React, { useState } from "react";
import { toast } from "sonner";
import AppointmentForm from "./AppointmentForm";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "./ui/alert-dialog";
import { Button } from "./ui/button";

type AppointmentCardProps = {
  appointment: Appointment;
  isFirstInSection?: boolean;
};

const AppointmentCard: React.FC<AppointmentCardProps> = ({
  appointment,
  isFirstInSection = false,
}) => {
  const [isDeleting, setIsDeleting] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const handleDelete = async () => {
    setIsDeleting(true);
    const result = await deleteAppointment(appointment.id);
    if (result?.error) {
      toast.error(result.error);
      setIsOpen(false);
      setIsDeleting(false);
      return;
    }
    toast.success("Agendamento removido com sucesso!");
    setIsDeleting(false);
    setIsOpen(false);
  };

  return (
    <div
      className={cn(
        "grid grid-cols-2 md:grid-cols-[15%_35%_30%_20%] items-center py-3",
        !isFirstInSection && "border-t border-border-divisor",
      )}
    >
      <div className="text-left pr-4 md:pr-0">
        <span className="text-label-small-size text-content-primary font-semibold">
          {appointment.time}
        </span>
      </div>
      <div className="text-right md:text-left md:pr-4 ">
        <div className="flex items-center justify-end md:justify-start  gap-1">
          <span className="text-label-small-size text-content-primary font-semibold">
            {appointment.petName}
          </span>
          <span className="text-paragraph-small-size text-content-secondary">
            /
          </span>
          <span className="text-paragraph-small-size text-content-secondary ">
            {appointment.tutorName}
          </span>
        </div>
      </div>
      <div className="text-left pr-4 hidden md:block mt-1 md:mt-0 col-span-2 md:col-span-1">
        <span className="text-paragraph-small-size text-content-secondary">
          {appointment.description}
        </span>
      </div>
      <div className="text-right mt-2 md:mt-0 col-span-2 md:col-span-1 flex justify-end items-center gap-2">
        <AppointmentForm apppointment={appointment}>
          <Button variant="edit" size="icon">
            <Pen size={16} />
          </Button>
        </AppointmentForm>
        <AlertDialog open={isOpen} onOpenChange={setIsOpen}>
          <AlertDialogTrigger
            render={
              <Button variant="remove" size="icon">
                <Trash2 size={16} />
              </Button>
            }
          />
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Remover agendamento</AlertDialogTitle>
              <AlertDialogDescription>
                Tem certeza que deseja remover este agendamento? Esta ação não
                pode ser desfeita.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel variant="outline">Cancel</AlertDialogCancel>
              <AlertDialogAction
                variant="remove"
                onClick={handleDelete}
                disabled={isDeleting}
                className="bg-[#ef4444]"
              >
                {isDeleting && <Loader2 className="mr-2 size-4 animate-spin" />}{" "}
                Sim
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    </div>
  );
};

export default AppointmentCard;
