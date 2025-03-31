"use client";
import React, { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { zodResolver } from "@hookform/resolvers/zod";
import { set, useForm } from "react-hook-form";
import { z } from "zod";
import { MoveUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "@/components/ui/use-toast";

const FormSchema = z.object({
  name: z.string().nonempty("Name is required"),
  email: z.string().email("Invalid email").nonempty("Email is required"),
  topic: z.string().nonempty("Topic is required"),
  message: z
    .string()
    .min(20, { message: "Must be 20 or more characters long" })
    .nonempty("Message is required"),
});

const ContactUsForm = ({ t }: any) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  const form = useForm<z.infer<typeof FormSchema>>({
    resolver: zodResolver(FormSchema),
  });

  function onSubmit(data: z.infer<typeof FormSchema>) {
    if (formRef.current) {
      setIsSubmitting(true);
      emailjs
        .sendForm(
          process.env.NEXT_PUBLIC_SERVICE_ID as string,
          process.env.NEXT_PUBLIC_TEMPLETE_ID as string,
          formRef.current,
          process.env.NEXT_PUBLIC_PUBLIC_KEY
        )
        .then(
          () => {
            form.reset({
              name: "",
              email: "",
              topic: "",
              message: "",
            });
            toast({
              title: "Success",
              description: "Message sent successfully",
            });
          },
          (error) => {
            console.log("FAILED...", error);
          }
        )
        .finally(() => {
          setIsSubmitting(false);
        });
    } else {
      console.error("Form reference is not available.");
    }
  }

  return (
    <Form {...form}>
      <form
        ref={formRef}
        onSubmit={form.handleSubmit(onSubmit)}
        className="w-full space-y-6"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-black font-medium">
                  {t.label1}
                </FormLabel>
                <FormControl>
                  <Input placeholder={t.placeholder1} {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-black font-medium">
                  {t.label2}
                </FormLabel>
                <FormControl>
                  <Input placeholder={t.placeholder2} {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>
        <FormField
          control={form.control}
          name="topic"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-black font-medium">
                {t.label3}
              </FormLabel>
              <FormControl>
                <Input placeholder={t.placeholder3} {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="message"
          render={({ field }) => (
            <FormItem>
              <FormLabel>{t.label4}</FormLabel>
              <FormControl>
                <Textarea
                  placeholder={t.placeholder4}
                  className="resize-none"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button
          className={`w-fit flex flex-row items-center bg-primary text-secondaryBackground ${
            isSubmitting
              ? " cursor-not-allowed animate-pulse pointer-events-none"
              : null
          }`}
          disabled={isSubmitting}
          type="submit"
        >
          {t.btn}{" "}
          <span className="ml-2">
            <MoveUpRight size={16} />
          </span>{" "}
        </Button>
      </form>
    </Form>
  );
};

export default ContactUsForm;
