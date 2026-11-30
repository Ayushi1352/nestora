"use client";

import type { EnquiryFormData, FormField } from "@/types/templates.types";
import { useDummySubmit } from "@/components/ui/useDummySubmit";
import { Icon } from "@/components/ui/Icon";
import { FormSuccess, Spinner } from "@/components/ui/FormSuccess";
import { buttonArrow, buttonClass, buttonSize } from "@/components/ui/buttonStyles";

/** Soft sage fields with rounded corners and a line icon on the left; white with a brass ring when focused */
const base =
  "peer w-full appearance-none rounded-xl border border-transparent bg-[var(--color-bg-sage)] pl-11 pr-4 font-sans text-[0.95rem] font-medium text-[var(--color-forest-ink)] outline-none transition-[background-color,border-color,box-shadow] placeholder:text-[var(--color-text-muted)] focus:border-[var(--color-brass)] focus:bg-[var(--color-white)] focus:shadow-[0_0_0_4px_var(--color-brass-ring)] lg:rounded-[0.9rem] lg:border-[0.0625rem] lg:pl-[4.2rem] lg:pr-[1.6rem] lg:text-[1.4rem]";
const field = `${base} h-12 lg:h-[4.3rem]`;
const iconClass =
  "pointer-events-none absolute left-4 size-[1.1rem] text-[var(--color-text-muted)] transition-colors peer-focus:text-[var(--color-brass-deep)] lg:left-[1.5rem] lg:size-[1.6rem]";

type FieldProps = {
  name: string;
  field: FormField;
  type?: string;
  autoComplete?: string;
  className?: string;
};

const Field = ({ name, field: data, type = "text", autoComplete, className = "" }: FieldProps) => (
  <label className={`relative flex items-center ${className}`}>
    <span className="sr-only">{data.placeholder}</span>
    <input name={name} type={type} required placeholder={data.placeholder} autoComplete={autoComplete} className={field} />
    <Icon name={data.icon} className={iconClass} strokeWidth={1.7} />
  </label>
);

/** The consultation form; dummy submit with a thank-you message in place of the button */
export const EnquiryForm = ({ data }: { data: EnquiryFormData }) => {
  const submit = useDummySubmit();
  const { fields } = data;

  // remounting the form (via key) after each send clears every field
  return (
    <form
      key={submit.round}
      onSubmit={submit.onSubmit}
      onInput={submit.onInput}
      aria-busy={submit.sending}
      className="mt-6 grid gap-3.5 sm:grid-cols-2 sm:gap-4 lg:mt-[2.2rem] lg:gap-[1.2rem]"
    >
      <Field name="name" field={fields.name} autoComplete="name" />
      <Field name="phone" type="tel" field={fields.phone} autoComplete="tel" />
      {/* e-mail addresses run long, so the e-mail and the interest each take a full row */}
      <Field name="email" type="email" field={fields.email} autoComplete="email" className="sm:col-span-2" />

      <label className="relative flex items-center sm:col-span-2">
        <span className="sr-only">{fields.interest.placeholder}</span>
        <select name="interest" required defaultValue="" className={`${field} pr-10 invalid:text-[var(--color-text-muted)] lg:pr-[4rem]`}>
          <option value="" disabled>
            {fields.interest.placeholder}
          </option>
          {fields.interest.options.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
        <Icon name={fields.interest.icon} className={iconClass} strokeWidth={1.7} />
        <Icon name="TbChevronDown" className="pointer-events-none absolute right-4 size-4 text-[var(--color-text-muted)] lg:right-[1.5rem] lg:size-[1.5rem]" strokeWidth={2} />
      </label>

      <label className="relative flex sm:col-span-2">
        <span className="sr-only">{fields.message.placeholder}</span>
        <textarea name="message" rows={4} placeholder={fields.message.placeholder} className={`${base} h-32 resize-y py-3 lg:h-[8rem] lg:py-[1.1rem]`} />
        <Icon name={fields.message.icon} className={`${iconClass} top-3.5 lg:top-[1.4rem]`} strokeWidth={1.7} />
      </label>

      {submit.showMessage ? (
        <FormSuccess
          name={submit.name}
          title={data.successTitle}
          message={data.success}
          leaving={submit.status === "leaving"}
          visibleFor={submit.visibleFor}
          onClose={submit.dismiss}
          closeLabel={data.closeLabel}
          className="sm:col-span-2 lg:mt-[0.6rem]"
        />
      ) : (
        <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between lg:mt-[0.6rem] lg:gap-[2rem]">
          <button type="submit" disabled={submit.sending} className={`${buttonClass} ${buttonSize} w-full sm:w-auto`}>
            {submit.sending ? (
              <>
                <Spinner className="size-5 lg:size-[1.6rem]" />
                {data.sending}
              </>
            ) : (
              <>
                {data.button}
                <Icon name="TbArrowRight" className={`${buttonArrow} size-5 lg:size-[1.6rem]`} strokeWidth={2.2} />
              </>
            )}
          </button>
          <p className="text-center font-sans text-[0.82rem] text-[var(--color-text-muted)] sm:text-left lg:text-[1.2rem]">{data.note}</p>
        </div>
      )}
    </form>
  );
};
