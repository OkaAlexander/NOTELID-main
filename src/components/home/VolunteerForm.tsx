"use client";

import { useState } from "react";
import Image from "next/image";
import { useForm } from "react-hook-form";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";
import { FadeIn } from "@/components/common/FadeIn";

interface VolunteerFormData {
  name: string;
  email: string;
  message: string;
}

export function VolunteerForm() {
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<VolunteerFormData>();

  async function onSubmit(data: VolunteerFormData) {
    const formspreeId = process.env.NEXT_PUBLIC_FORMSPREE_VOLUNTEER_ID;

    if (!formspreeId) {
      await new Promise((r) => setTimeout(r, 800));
      setStatus("success");
      reset();
      return;
    }

    try {
      const res = await fetch(`https://formspree.io/f/${formspreeId}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (res.ok) {
        setStatus("success");
        reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  return (
    <section className="relative py-12 md:py-16 lg:py-24">
      <div className="absolute inset-0">
        <Image
          src="/images/general/bg-3.jpg"
          alt=""
          fill
          className="object-cover"
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-slate-900/70" />
      </div>

      <Container className="relative">
        <FadeIn>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-12 items-center">
            <div className="relative aspect-[4/3] rounded-lg overflow-hidden hidden md:block">
              <Image
                src="/images/general/bg-4.jpg"
                alt="Idea Focus volunteer activity"
                fill
                className="object-cover"
                sizes="50vw"
              />
            </div>

            <div>
              <h2 className="text-xl sm:text-2xl md:text-3xl font-semibold text-white mb-4 md:mb-6 font-[family-name:var(--font-heading)]">
                Be a Volunteer
              </h2>

              <form
                onSubmit={handleSubmit(onSubmit)}
                className="space-y-4"
                noValidate
              >
                <div>
                  <input
                    type="text"
                    placeholder="Your Name"
                    className="w-full rounded-md border border-white/20 bg-white/10 px-4 py-2.5 text-sm text-white placeholder:text-slate-300 focus:border-primary-400 focus:ring-1 focus:ring-primary-400 focus:outline-none"
                    {...register("name", { required: "Name is required" })}
                  />
                  {errors.name && (
                    <p className="mt-1 text-xs text-red-400">
                      {errors.name.message}
                    </p>
                  )}
                </div>

                <div>
                  <input
                    type="email"
                    placeholder="Your Email"
                    className="w-full rounded-md border border-white/20 bg-white/10 px-4 py-2.5 text-sm text-white placeholder:text-slate-300 focus:border-primary-400 focus:ring-1 focus:ring-primary-400 focus:outline-none"
                    {...register("email", {
                      required: "Email is required",
                      pattern: {
                        value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                        message: "Enter a valid email",
                      },
                    })}
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs text-red-400">
                      {errors.email.message}
                    </p>
                  )}
                </div>

                <div>
                  <textarea
                    rows={3}
                    placeholder="Message"
                    className="w-full rounded-md border border-white/20 bg-white/10 px-4 py-2.5 text-sm text-white placeholder:text-slate-300 focus:border-primary-400 focus:ring-1 focus:ring-primary-400 focus:outline-none resize-y"
                    {...register("message", {
                      required: "Message is required",
                    })}
                  />
                  {errors.message && (
                    <p className="mt-1 text-xs text-red-400">
                      {errors.message.message}
                    </p>
                  )}
                </div>

                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="bg-white text-slate-900 hover:bg-slate-100"
                >
                  {isSubmitting ? "Sending..." : "Send Message"}
                </Button>

                {status === "success" && (
                  <p className="text-sm text-green-400">
                    Thank you for volunteering! We will be in touch.
                  </p>
                )}
                {status === "error" && (
                  <p className="text-sm text-red-400">
                    Something went wrong. Please try again.
                  </p>
                )}
              </form>
            </div>
          </div>
        </FadeIn>
      </Container>
    </section>
  );
}
