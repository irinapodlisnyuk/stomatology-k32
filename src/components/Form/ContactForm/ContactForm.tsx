"use client";

import { FC, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { FormField } from "../FormField";
import { Button } from "../Button";
import styles from "./ContactForm.module.scss";
import stylesInput from "./Custom__contact.module.scss";
import stylesError from "@/components/Form/FormField/FormField.module.scss";
import stylesCheckbox from "./Checkbox-from.module.scss";
import Icon from "@/components/Icon/Icon";
import { ContactFormValues, ContactSchema } from "@/app/schema/ContactSchema";
import Link from "next/link";

interface ContactFormProps {
  onSuccess?: () => void;
  onError?: (message?: string) => void;
}

export const ContactForm: FC<ContactFormProps> = ({ onSuccess, onError }) => {
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(ContactSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      message: "",
      website: "",
      acceptTerms: false,
    },
  });

  const messageValue = watch("message") || "";

  const contactMutation = useMutation({
    mutationFn: async (data: ContactFormValues) => {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(
          errorData.error ||
            "Не получилось отправить заявку, проверьте интернет"
        );
      }

      return response.json();
    },
    onSuccess() {
      setServerError(null);
      reset();
      if (onSuccess) onSuccess();
    },
    onError(error: unknown) {
      const message =
        error instanceof Error
          ? error.message
          : "Не получилось отправить заявку, проверьте интернет";

      setServerError(message);
      if (onError) onError(message);
    },
  });

  return (
    <form
      id="k32-appointment-form"
      className={styles["contact-form"]}
      onSubmit={handleSubmit((data) => {
        setServerError(null);
        contactMutation.mutate(data);
      })}
    >
      {/* Поле Имя */}
      <FormField
        className={`${styles["contact-form__full-width"]} ${
          errors.name || contactMutation.isError
            ? stylesError["error-message__contact"]
            : ""
        }`}
        errorMessage={errors.name?.message}
      >
        <input
          type="text"
          className={stylesInput["custom__contact"]}
          placeholder="Ваше Имя"
          {...register("name")}
        />

        <input
          type="text"
          tabIndex={-1}
          autoComplete="off"
          style={{ position: "absolute", left: "-9999px", opacity: 0 }}
          {...register("website")}
        />
      </FormField>

      {/* Поле Email */}
      <FormField
        className={
          errors.email || contactMutation.isError
            ? stylesError["error-message__contact"]
            : ""
        }
        errorMessage={errors.email?.message}
      >
        <input
          type="email"
          className={stylesInput["custom__contact"]}
          placeholder="Адрес электронной почты"
          {...register("email")}
        />
      </FormField>

      {/* Поле Телефон */}
      <FormField
        className={
          errors.phone || contactMutation.isError
            ? stylesError["error-message__contact"]
            : ""
        }
        errorMessage={errors.phone?.message}
      >
        <input
          type="tel"
          className={stylesInput["custom__contact"]}
          placeholder="Номер телефона"
          {...register("phone")}
        />
      </FormField>

      {/* Поле Сообщение */}
      <FormField
        className={`${styles["contact-form__full-width"]} ${
          errors.message || contactMutation.isError
            ? stylesError["error-message__contact"]
            : ""
        }`}
        errorMessage={errors.message?.message}
      >
        <div className={stylesInput["form-post__textarea-wrapper"]}>
          <textarea
            {...register("message")}
            placeholder="Ваше сообщение"
            rows={8}
            maxLength={500}
            className={stylesInput["custom__textarea"]}
          />
          <div className={stylesInput["form-post__textarea-counter"]}>
            {messageValue.length} / 500
          </div>
        </div>
      </FormField>

      {/* Чекбокс */}
      <FormField
        className={
          errors.acceptTerms ? stylesError["error-message__contact"] : ""
        }
        errorMessage={errors.acceptTerms?.message}
      >
        <div className={stylesCheckbox["checkbox-from__wrapper"]}>
          <input
            type="checkbox"
            id="k32-accept-terms-checkbox"
            className={stylesCheckbox["custom__checkbox"]}
            {...register("acceptTerms")}
          />
          <label
            htmlFor="k32-accept-terms-checkbox"
            className={stylesCheckbox["custom__checkbox-label"]}
          >
            Я согласен на обработку {""}
            <Link
              href="/personal-data"
              prefetch={false}
              target="_blank"
              className={
                styles["contact-form__agreement-link"] ||
                stylesCheckbox["custom__checkbox-link"]
              }
              onClick={(e) => e.stopPropagation()}
            >
              персональных данных
            </Link>
            <Icon
              name="icon-check"
              className={stylesCheckbox["custom__checkbox-icon"]}
              aria-hidden="true"
            />
          </label>
        </div>
      </FormField>

      <Button
        type="submit"
        isLoading={contactMutation.isPending}
        className={styles["contact-form__btn"]}
      >
        Отправить сообщение
      </Button>

      {/* Вывод ошибки от сервера (например, о лимите в 15 минут) */}
      {!onError && serverError && (
        <p
          style={{
            color: "#d93025",
            fontSize: "14px",
            marginTop: "10px",
            gridColumn: "1 / -1",
          }}
        >
          {serverError}
        </p>
      )}
    </form>
  );
};