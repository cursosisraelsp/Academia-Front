import React from 'react';
import { useFormContext } from 'react-hook-form';
import type { WizardValues } from '@/domain/model/WizardForm';
import style from '../Steps.module.css';

export const Step2: React.FC = () => {
  const {
    register,
    formState: { errors },
    watch,
  } = useFormContext<WizardValues>();

  const selectedFiles = watch('documents') as FileList | undefined;
  const selectedNames = selectedFiles ? Array.from(selectedFiles).map((file) => file.name) : [];
  const documentsError = errors.documents?.message?.toString();

  return (
    <fieldset className={style.fieldset}>
      <legend className={style.tituloPasos}>Paso 2: Documentación</legend>

      <div className={style.fieldGroup}>
        <label htmlFor="documents" className={style.fieldLabel}>
          Adjunta la documentación
        </label>

        <div className={`${style.uploadBox} ${documentsError ? style.uploadBoxError : ''}`}>
          <input
            id="documents"
            type="file"
            accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
            data-testid="file-input"
            multiple
            className={style.fileInput}
            aria-invalid={Boolean(documentsError)}
            aria-describedby={documentsError ? 'documents-error' : undefined}
            {...register('documents', {
              validate: (value) =>
                (value && (value as FileList).length > 0) || 'Debe adjuntar al menos un archivo',
            })}
          />
        </div>

        <small className={style.helpText}>
          Formatos permitidos: PDF, DOC, DOCX, JPG, PNG. Tamaño máximo: 5MB por archivo.
        </small>

        {selectedNames.length > 0 && (
          <div className={style.fileSummary}>
            <span className={style.fileSummaryTitle}>Archivos seleccionados:</span>
            <ul className={style.fileList}>
              {selectedNames.map((name) => (
                <li key={name}>{name}</li>
              ))}
            </ul>
          </div>
        )}

        {documentsError && (
          <p id="documents-error" className={style.errorMessage} role="alert">
            {documentsError}
          </p>
        )}
      </div>
    </fieldset>
  );
};