"use client";

import { createAppointment, updateAppointment } from "@/app/actions";
import { cn } from "@/lib/utils";
import { Appointment } from "@/types/appointment";
import { zodResolver } from "@hookform/resolvers/zod";
import { format, setHours, setMinutes, startOfToday } from "date-fns";
import {
  CalendarIcon,
  ChevronDownIcon,
  Clock,
  Dog,
  Loader2,
  Phone,
  User,
} from "lucide-react";
import React, { useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { IMaskInput } from "react-imask";
import { toast } from "sonner";
import * as zod from "zod";
import { Button } from "./ui/button";
import { Calendar } from "./ui/calendar";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "./ui/dialog";
import { Field, FieldContent, FieldError, FieldLabel } from "./ui/field";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  InputGroupTextarea,
} from "./ui/input-group";
import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";

const generateTimeOptions = () => {
  const times = [];

  for (let hour = 9; hour <= 20; hour++) {
    for (let minute = 0; minute < 60; minute += 30) {
      times.push(
        `${hour.toString().padStart(2, "0")}:${minute.toString().padStart(2, "0")}`,
      );
    }
  }
  return times;
};

const TIME_OPTIONS = generateTimeOptions();

const appointmentSchema = zod
  .object({
    tutorName: zod.string().min(3, "O nome do tutor é obrigatorio"),
    petName: zod.string().min(3, "O nome do pet é obrigatorio"),
    phone: zod.string().min(11, "O nome do pet é obrigatorio"),
    description: zod.string().min(3, "Descrição é obrigatorio"),
    scheduleAt: zod
      .date({ message: "A data é obrigatoria" })
      .min(startOfToday(), "A data não pode ser no passado"),
    time: zod.string().min(1, "A hora é obrigatorio"),
  })
  .refine(
    (data) => {
      const [hours, minute] = data.time.split(":");
      const scheduleDateTime = setMinutes(
        setHours(data.scheduleAt, Number(hours)),
        Number(minute),
      );
      console.log(scheduleDateTime);
      return scheduleDateTime > new Date();
    },
    { path: ["time"], message: "O horario nao pode ser no passado" },
  );

type AppointmentFormData = zod.infer<typeof appointmentSchema>;

type AppointmentFormProps = {
  children?: React.ReactElement;
  apppointment?: Appointment;
};

const AppointmentForm: React.FC<AppointmentFormProps> = ({
  apppointment,
  children,
}) => {
  console.log(apppointment);
  const [isOpen, setIsOpen] = useState(false);
  const [showCallendarPoppover, setShowCallendarPopover] = useState(false);
  const { control, handleSubmit, formState, reset } =
    useForm<AppointmentFormData>({
      resolver: zodResolver(appointmentSchema),
      defaultValues: {
        description: "",
        petName: "",
        phone: "",
        tutorName: "",
        scheduleAt: undefined,
        time: "",
      },
    });

  const onSubmit = async (data: AppointmentFormData) => {
    const [hours, minutes] = data.time.split(":");
    const scheduleDateTime = setMinutes(
      setHours(data.scheduleAt, Number(hours)),
      Number(minutes),
    );
    const dataToSend = { ...data, scheduleAt: scheduleDateTime };

    if (apppointment && apppointment.id) {
      const result = await updateAppointment(apppointment.id, dataToSend);
      if (result?.error) {
        toast.error(result.error);
        return;
      }
      toast.success("Agendamento atualizado com sucesso!");
    } else {
      const result = await createAppointment(dataToSend);

      if (result?.error) {
        toast.error(result.error);
        return;
      }
      toast.success("Agendamento criado com sucesso!");
    }

    setIsOpen(false);
  };

  useEffect(() => {
    reset(apppointment);
  }, [apppointment, reset]);

  return (
    <Dialog onOpenChange={setIsOpen} open={isOpen}>
      <DialogTrigger render={children} />
      <DialogContent
        variant="appointment"
        overlayVariant="blurred"
        showCloseButton={true}
      >
        <DialogHeader>
          <DialogTitle size="modal">Agende um atendimento</DialogTitle>
          <DialogDescription size="modal">
            Preencha os dados do cliente para realizar o agendamento:
          </DialogDescription>
        </DialogHeader>
        <form
          onSubmit={handleSubmit(onSubmit)}
          id="form-rhf-demo"
          className="gap-2 flex flex-col"
        >
          <Controller
            control={control}
            name="tutorName"
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel
                  htmlFor="form-rhf-demo-title"
                  className="text-label-medium-size text-content-primary"
                >
                  Nome do tutor
                </FieldLabel>
                <FieldContent>
                  <InputGroup>
                    <InputGroupInput
                      {...field}
                      id="form-rhf-demo-title"
                      aria-invalid={fieldState.invalid}
                      placeholder="Nome do tutor"
                      autoComplete="off"
                    />
                    <InputGroupAddon>
                      <User className="text-content-brand size-6" />
                    </InputGroupAddon>
                  </InputGroup>
                </FieldContent>

                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />
          <Controller
            control={control}
            name="petName"
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel
                  htmlFor="form-rhf-demo-title"
                  className="text-label-medium-size text-content-primary"
                >
                  Nome do Pet
                </FieldLabel>
                <FieldContent>
                  <InputGroup>
                    <InputGroupInput
                      {...field}
                      id="form-rhf-demo-title"
                      aria-invalid={fieldState.invalid}
                      placeholder="Nome do Pet"
                      autoComplete="off"
                    />
                    <InputGroupAddon>
                      <Dog className="text-content-brand size-6" />
                    </InputGroupAddon>
                  </InputGroup>
                </FieldContent>
                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />
          <Controller
            control={control}
            name="phone"
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel
                  htmlFor="form-rhf-demo-title"
                  className="text-label-medium-size text-content-primary"
                >
                  Telefone
                </FieldLabel>
                <FieldContent>
                  <div className="relative w-full">
                    <Phone
                      className="absolute left-3 top-1/2 -translate-y-1/2 transform text-content-brand"
                      size={20}
                    />
                    <IMaskInput
                      placeholder="(99) 99999-9999"
                      mask="(00) 00000-0000"
                      className="pl-10 flex h-12 w-full rounded-md border border-border-primary bg-background-tertiary px-3 py-2 text-sm text-content-primary ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-content-secondary focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-offset-0 focus-visible:ring-border-brand disabled:cursor-not-allowed disabled:opacity-50 hover:border-border-secondary focus:border-border-brand focus-visible:border-border-brand aria-invalid:ring-destructive/20 aria-invalid:border-destructive"
                      {...field}
                    />
                  </div>
                </FieldContent>

                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />
          <Controller
            control={control}
            name="description"
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel
                  htmlFor="form-rhf-demo-title"
                  className="text-label-medium-size text-content-primary"
                >
                  Descrição
                </FieldLabel>
                <FieldContent>
                  <InputGroup>
                    <InputGroupTextarea
                      {...field}
                      id="form-rhf-demo-title"
                      aria-invalid={fieldState.invalid}
                      placeholder="Descriçao"
                      autoComplete="off"
                      className="resize-none"
                    />
                  </InputGroup>
                </FieldContent>
                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />
          <div className="space-y-4 md:grid md:grid-cols-2 md:gap-4 md:space-y-0">
            <Controller
              control={control}
              name="scheduleAt"
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel
                    htmlFor="form-rhf-demo-title"
                    className="text-label-medium-size text-content-primary"
                  >
                    Data
                  </FieldLabel>
                  <FieldContent>
                    <Popover
                      open={showCallendarPoppover}
                      onOpenChange={setShowCallendarPopover}
                    >
                      <PopoverTrigger
                        render={
                          <Button
                            type="button"
                            variant="outline"
                            className={cn(
                              "w-full justify-between text-left font-normal bg-background-tertiary border-border-primary text-content-primary hover:bg-background-tertiary hover:border-border-secondary hover:text-content-primary focus-visible:ring-offset-0 focus-visible:ring-1 focus-visible:ring-border-brand focus:border-border-brand focus-visible:border-border-brand",
                              !field.value && "text-content-secondary",
                            )}
                          >
                            <div className="flex items-center gap-2">
                              <CalendarIcon className="size-6 text-content-brand" />
                              {field.value ? (
                                format(field.value, "dd/MM/yyyy")
                              ) : (
                                <span>Selecione uma data</span>
                              )}
                            </div>
                            <ChevronDownIcon className="size-4 opacity-50" />
                          </Button>
                        }
                      />
                      <PopoverContent className="w-auto p-0 " align="start">
                        <Calendar
                          mode="single"
                          selected={field.value}
                          onSelect={(data) => {
                            field.onChange(data);
                            setShowCallendarPopover(false);
                          }}
                          disabled={(date: Date) => date < startOfToday()}
                        />
                      </PopoverContent>
                    </Popover>
                  </FieldContent>

                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
            <Controller
              control={control}
              name="time"
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel
                    htmlFor="form-rhf-demo-title"
                    className="text-label-medium-size text-content-primary"
                  >
                    Hora
                  </FieldLabel>
                  <FieldContent>
                    <Select
                      items={TIME_OPTIONS.map((value) => ({
                        label: value,
                        value,
                      }))}
                      onValueChange={field.onChange}
                      value={field.value}
                    >
                      <SelectTrigger>
                        <div className="flex flex-row gap-2 items-center">
                          <Clock className="size-6 text-content-brand" />
                          <SelectValue placeholder="--:--" />
                        </div>
                      </SelectTrigger>
                      <SelectContent alignItemWithTrigger={false}>
                        <SelectGroup>
                          {TIME_OPTIONS.map((value) => ({
                            label: value,
                            value,
                          })).map((item) => (
                            <SelectItem key={item.value} value={item.value}>
                              {item.label}
                            </SelectItem>
                          ))}
                        </SelectGroup>
                      </SelectContent>
                    </Select>
                  </FieldContent>
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
          </div>
        </form>
        <div className="flex justify-end mt-4">
          <Button
            type="submit"
            form="form-rhf-demo"
            variant="brand"
            disabled={formState.isSubmitting}
          >
            {formState.isSubmitting && (
              <Loader2 className=" size-4 animate-spin" />
            )}
            Agendar
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default AppointmentForm;
