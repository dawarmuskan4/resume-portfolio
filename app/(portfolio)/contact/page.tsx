"use client";


import { useEffect, useState } from "react";


import PageHeading from "@/components/custom/page-heading";
import { Button } from "@/components/ui/button";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  contactFormSchema,
  ContactFormValues,
} from "@/lib/validation/contact-schema";
import { sendEmail } from "@/lib/send";
import { IconLoader2 } from "@tabler/icons-react";



const ContactPage = () => {
  const [status, setStatus] = useState("");
  const [user, setUser] = useState(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
  });

  useEffect(() => {
    const fetchUser = async () => {
      const res = await fetch("/api/get-user?email=dawarmuskan4@gmail.com");
      const user = await res.json();
      setUser(user);
     // console.log("User fetched:", user);
    };

    fetchUser();
  }, []);

  const onSubmit = async (data: ContactFormValues) => {
    const formData = new FormData();
    formData.append("name", data.name);
    formData.append("email", data.email);
    formData.append("message", data.message);

    //console.log(formData);

    const res = await sendEmail(formData, user);
    if (res.success) {
      setStatus("✅ Message sent!");
      reset();
      setTimeout(() => {
        setStatus("");
      }, 5000);
    } else {
      setStatus("❌ Failed to send. Try again.");
    }
  };


  return (
    <div className="py-10">
      <PageHeading
        title="Let's Connect 🚀"
        description="Your mission, should you choose to accept it, is to fill out the form below. 😉"
      />
      {user ? (
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="shadow-section-inset dark:shadow-section-inset-dark mx-auto my-6 border-y  px-4 mt-12 py-12 border-neutral-200 dark:border-neutral-800"
        >
          <div className="mt-10 max-w-lg space-y-5 mx-auto w-full">
            {/* Name */}
            <div className="w-full">
              <label
                htmlFor="name"
                className="text-sm font-medium tracking-tight text-neutral-600"
              >
                Full name
              </label>
              <input
                id="name"
                {...register("name")}
                placeholder="John Doe"
                className="mt-2 w-full px-2 py-2 text-sm rounded-md shadow-[var(--shadow-aceternity)] focus:ring-2 focus:outline-none border border-neutral-200 dark:border-neutral-800"
              />
              {errors.name && (
                <p className="text-sm text-red-500 mt-1">{errors.name.message}</p>
              )}
            </div>

            {/* Email */}
            <div className="w-full">
              <label
                htmlFor="email"
                className="text-sm font-medium tracking-tight text-neutral-600"
              >
                Email Address
              </label>
              <input
                id="email"
                {...register("email")}
                placeholder="abc@gmail.com"
                className="mt-2 w-full px-2 py-2 text-sm rounded-md shadow-[var(--shadow-aceternity)] focus:ring-2 focus:outline-none border border-neutral-200 dark:border-neutral-800"
              />
              {errors.email && (
                <p className="text-sm text-red-500 mt-1">
                  {errors.email.message}
                </p>
              )}
            </div>

            {/* Message */}
            <div className="w-full">
              <label
                htmlFor="message"
                className="text-sm font-medium tracking-tight text-neutral-600"
              >
                Message
              </label>
              <textarea
                id="message"
                {...register("message")}
                rows={4}
                placeholder="You are awesome"
                className="mt-2 w-full resize-none px-2 py-2 text-sm rounded-md shadow-[var(--shadow-aceternity)] focus:ring-2 focus:outline-none border border-neutral-200 dark:border-neutral-800"
              />
              {errors.message && (
                <p className="text-sm text-red-500 mt-1">
                  {errors.message.message}
                </p>
              )}
            </div>

            {/* Submit */}
            <Button
              type="submit"
              size={"lg"}
              disabled={isSubmitting}
              className="rounded-md border border-neutral-200 bg-blue-700 px-4 py-1.5 text-sm text-neutral-50 shadow-[0px_4px_8px_0px_var(--color-blue-100)_inset] transition-colors hover:bg-blue-600 dark:border-neutral-700 dark:bg-indigo-700 dark:hover:bg-indigo-800 dark:text-indigo-200 dark:shadow-[0px_4px_8px_0px_var(--color-indigo-700)_inset] w-full md:w-auto md:ml-auto flex"
            >
              {isSubmitting ? "Sending..." : "Send Message"}
            </Button>

            {/* Status Message */}
            {status.trim() !== "" && <p className="mt-2 text-sm">{status}</p>}
          </div>
        </form>
      ) : (
        <div className="shadow-section-inset dark:shadow-section-inset-dark mx-auto my-6 border-y border-neutral-100 px-4 mt-12 py-12 dark:border-neutral-800 flex flex-col items-center justify-center">
          <IconLoader2 className="w-5 h-5 animate-spin" />
        </div>
      )}
    </div>
  );
};

export default ContactPage;
