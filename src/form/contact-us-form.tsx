"use client";
import React, { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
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
import { toast } from "@/hooks/use-toast";

const FormSchema = z.object({
  name: z.string().nonempty("Name is required"),
  email: z.string().email("Invalid email").nonempty("Email is required"),
  topic: z.string().nonempty("Topic is required"),
  message: z
    .string()
    .min(20, { message: "Must be 20 or more characters long" })
    .nonempty("Message is required"),
});

const ContactUsForm = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  const form = useForm<z.infer<typeof FormSchema>>({
    resolver: zodResolver(FormSchema),
  });

  function onSubmit() {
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
                  Your Name
                </FormLabel>
                <FormControl>
                  <Input placeholder="Your Name" {...field} />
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
                  Your Email
                </FormLabel>
                <FormControl>
                  <Input placeholder="your@gmail.com" {...field} />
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
                Your Topic
              </FormLabel>
              <FormControl>
                <Input placeholder="Topic" {...field} />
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
              <FormLabel>Your Message</FormLabel>
              <FormControl>
                <Textarea
                  placeholder="Type your message ..."
                  className="resize-none"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button
          className={`mt-5 w-fit flex flex-row items-center bg-primary text-secondary Background ${
            isSubmitting
              ? " cursor-not-allowed animate-pulse pointer-events-none"
              : null
          }`}
          disabled={isSubmitting}
          type="submit"
        >
          Submit{" "}
          <span className="ml-2">
            <MoveUpRight size={16} />
          </span>{" "}
        </Button>
      </form>
    </Form>
  );
};

export default ContactUsForm;
