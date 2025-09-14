"use server";

import { z } from "zod";
import { contactFormSchema, type ContactFormState } from "./definitions";

export async function submitContactForm(
  data: z.infer<typeof contactFormSchema>
): Promise<ContactFormState> {
  const validatedFields = contactFormSchema.safeParse(data);

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: "Veuillez corriger les erreurs dans le formulaire.",
      success: false,
    };
  }

  // In a real app, you would handle the form submission, e.g., send an email.
  console.log("New contact form submission:", validatedFields.data);

  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  return {
    message: "Merci ! Votre message a été envoyé avec succès.",
    success: true,
  };
}
