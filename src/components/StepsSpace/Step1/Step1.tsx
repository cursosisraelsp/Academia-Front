import React from 'react';
import { useFormContext } from 'react-hook-form';
import type { WizardValues } from '@/domain/model/WizardForm';
import style from '../Steps.module.css';

export const Step1: React.FC = () => {
  const {
    register,
    formState: { errors },
  } = useFormContext<WizardValues>();

  const nameError = errors.name?.message?.toString();
  const emailError = errors.email?.message?.toString();

  return (
    <fieldset className={style.fieldset}>
      <legend className={style.tituloPasos}>Paso 1: Información básica</legend>

      <div className={style.fieldGroup}>
        <label htmlFor="name" className={style.fieldLabel}>
          Nombre
        </label>
        <input
          id="name"
          type="text"
          autoComplete="name"
          placeholder="Tu nombre"
          className={style.textInput}
          aria-invalid={Boolean(nameError)}
          aria-describedby={nameError ? 'name-error' : undefined}
          {...register('name')}
        />
        {nameError && (
          <p id="name-error" className={style.errorMessage} role="alert">
            {nameError}
          </p>
        )}
      </div>

      <div className={style.fieldGroup}>
        <label htmlFor="email" className={style.fieldLabel}>
          Email
        </label>
        <input
          id="email"
          type="email"
          autoComplete="email"
          placeholder="tu@email.com"
          className={style.textInput}
          aria-invalid={Boolean(emailError)}
          aria-describedby={emailError ? 'email-error' : undefined}
          {...register('email')}
        />
        {emailError && (
          <p id="email-error" className={style.errorMessage} role="alert">
            {emailError}
          </p>
        )}
      </div>
    </fieldset>
  );
};

