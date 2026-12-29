"use client";

import { useCallback, useState, type BaseSyntheticEvent } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  useForm,
  type FieldErrors,
  type UseFormGetValues,
  type UseFormRegister,
  type UseFormReset,
} from "react-hook-form";
import { CONTACT_STATUS } from "../constants";
import { EMPTY_CONTACT_FORM } from "../data";
import { contactFormSchema } from "../schema";
import type {
  ContactFormValues,
  ContactStatus,
  SendContactMessage,
} from "../types";

export interface UseContactFormResult {
  readonly register: UseFormRegister<ContactFormValues>;
  readonly getValues: UseFormGetValues<ContactFormValues>;
  readonly reset: UseFormReset<ContactFormValues>;
  readonly errors: FieldErrors<ContactFormValues>;
  readonly status: ContactStatus;
  readonly submit: (event?: BaseSyntheticEvent) => Promise<void>;
}

/** Stand-in until a contact endpoint exists; nothing leaves the browser. */
const acceptLocally: SendContactMessage = async () => {};

async function deliverMessage(
  send: SendContactMessage,
  values: ContactFormValues
): Promise<ContactStatus> {
  try {
    await send(values);
    return CONTACT_STATUS.SENT;
  } catch {
    return CONTACT_STATUS.FAILED;
  }
}

function useDelivery(send: SendContactMessage) {
  const [status, setStatus] = useState<ContactStatus>(CONTACT_STATUS.IDLE);

  const deliver = useCallback(
    async (values: ContactFormValues) => {
      setStatus(CONTACT_STATUS.SENDING);
      const outcome = await deliverMessage(send, values);
      setStatus(outcome);
      return outcome;
    },
    [send]
  );

  const clearStatus = useCallback(() => setStatus(CONTACT_STATUS.IDLE), []);

  return { status, deliver, clearStatus };
}

export function useContactForm(
  send: SendContactMessage = acceptLocally
): UseContactFormResult {
  const { status, deliver, clearStatus } = useDelivery(send);
  const {
    register,
    getValues,
    reset,
    handleSubmit,
    formState: { errors },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: EMPTY_CONTACT_FORM,
  });

  const onValid = useCallback(
    async (values: ContactFormValues) => {
      const outcome = await deliver(values);
      if (outcome === CONTACT_STATUS.SENT) reset(EMPTY_CONTACT_FORM);
    },
    [deliver, reset]
  );

  const submit = useCallback(
    (event?: BaseSyntheticEvent) => handleSubmit(onValid, clearStatus)(event),
    [handleSubmit, onValid, clearStatus]
  );

  return { register, getValues, reset, errors, status, submit };
}
