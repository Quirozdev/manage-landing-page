import Button from "@/shared/components/Button";
import { cn } from "@/shared/utils/cn";
import { useState, type SyntheticEvent } from "react";

export default function ContactForm() {
  const [email, setEmail] = useState("");
  const [isInvalid, setIsInvalid] = useState(false);

  function onSubmit(e: SyntheticEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.target as HTMLFormElement;
    if (!form.checkValidity() || email.length === 0) {
      setIsInvalid(true);
    } else {
      setIsInvalid(false);
    }
  }

  return (
    <div className="flex flex-col justify-between">
      <form
        className="flex gap-x-2 md:gap-x-6 xl:gap-x-2"
        onSubmit={onSubmit}
        noValidate={true}
      >
        <div className="flex flex-1 flex-col gap-y-2">
          <label htmlFor="email" className="sr-only">
            Email
          </label>
          <input
            id="email"
            type="email"
            name="email"
            required
            autoComplete="email"
            aria-invalid={isInvalid}
            aria-describedby={isInvalid ? "email-error-msg" : undefined}
            className={cn(
              "text-preset-5-regular rounded-[22px] border border-transparent bg-white px-6 py-2 text-gray-400 md:px-8 xl:px-4",
              isInvalid && "border-red-500 text-red-500",
            )}
            placeholder="Updates in your inbox..."
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setIsInvalid(false);
            }}
          />
          <span
            id="email-error-msg"
            aria-live="polite"
            aria-atomic="true"
            className={cn(
              "text-preset-6 invisible -mb-4 pl-4 text-red-500",
              isInvalid && "visible",
            )}
          >
            Please insert a valid email
          </span>
        </div>
        <Button type="submit" className="self-start py-3 shadow-none">
          Go
        </Button>
      </form>
      <p className="text-preset-5-medium hidden text-center text-white opacity-50 xl:inline-block">
        Copyright 2020. All Rights Reserved
      </p>
    </div>
  );
}
