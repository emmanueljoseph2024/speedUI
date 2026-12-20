/**
 * useForm — headless form state hook.
 *
 * Owns:
 *   - per-field values
 *   - per-field errors (set by validate)
 *   - touched state
 *   - submit lifecycle (idle → submitting → success | error)
 *   - demo mode (simulated success when no onSubmit is supplied)
 *
 * Does NOT own:
 *   - rendering (no JSX)
 *   - styling (no classes)
 *   - backend calls (onSubmit is consumer-supplied)
 */

import { useCallback, useEffect, useRef, useState } from "react";

export type FieldValue = string | boolean | number;
export type FormValues = Record<string, FieldValue>;
export type FormErrors<T> = Partial<Record<keyof T, string>>;
export type FormTouched<T> = Partial<Record<keyof T, boolean>>;

export type SubmitStatus = "idle" | "submitting" | "success" | "error";

export interface UseFormOptions<T extends object> {
  /** Initial values for every field. */
  initialValues: T;

  /**
   * Validation rules. Receives current values, returns a map of
   * field → error message. Empty string / omitted key means valid.
   */
  validate?: (values: T) => FormErrors<T>;

  /**
   * Submit handler. When provided, replaces the demo simulation.
   * May be sync or async; the hook awaits it if it returns a promise.
   * A thrown error puts the form into "error" status.
   */
  onSubmit?: (values: T) => void | Promise<void>;

  /** Called when the demo simulation completes or onSubmit resolves. */
  onSuccess?: (values: T) => void;

  /** Called when onSubmit rejects. */
  onError?: (error: unknown) => void;

  /** Simulated delay for demo mode, in ms. Default: 800. */
  demoDelayMs?: number;
}

export interface UseFormReturn<T extends object> {
  values: T;
  errors: FormErrors<T>;
  touched: FormTouched<T>;
  status: SubmitStatus;
  isSubmitting: boolean;
  isSuccess: boolean;
  isError: boolean;

  setValue: <K extends keyof T>(field: K, value: T[K]) => void;
  setFieldTouched: <K extends keyof T>(field: K) => void;

  fieldProps: <K extends keyof T>(
    field: K,
  ) => {
    name: string;
    value: T[K];
    onChange: (value: T[K]) => void;
    onBlur: () => void;
  };

  handleSubmit: (event?: { preventDefault?: () => void }) => Promise<void>;
  reset: () => void;
}

export function useForm<T extends object>(
  options: UseFormOptions<T>,
): UseFormReturn<T> {
  const {
    initialValues,
    validate,
    onSubmit,
    onSuccess,
    onError,
    demoDelayMs = 800,
  } = options;

  const [values, setValues] = useState<T>(initialValues);
  const [errors, setErrors] = useState<FormErrors<T>>({});
  const [touched, setTouched] = useState<FormTouched<T>>({});
  const [status, setStatus] = useState<SubmitStatus>("idle");

  const alive = useRef(true);
  useEffect(() => {
    alive.current = true;
    return () => {
      alive.current = false;
    };
  }, []);

  const setValue = useCallback(<K extends keyof T>(field: K, value: T[K]) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  }, []);

  const runValidation = useCallback(
    (toValidate: T): FormErrors<T> => (validate ? validate(toValidate) : {}),
    [validate],
  );

  const setFieldTouched = useCallback(
    <K extends keyof T>(field: K) => {
      setTouched((prev) => ({ ...prev, [field]: true }));
      setValues((current) => {
        const nextErrors = runValidation(current);
        setErrors((prev) => ({
          ...prev,
          [field]: nextErrors[field],
        }));
        return current;
      });
    },
    [runValidation],
  );

  const fieldProps = useCallback(
    <K extends keyof T>(field: K) => ({
      name: String(field),
      value: values[field],
      onChange: (value: T[K]) => setValue(field, value),
      onBlur: () => setFieldTouched(field),
    }),
    [values, setValue, setFieldTouched],
  );

  const handleSubmit = useCallback(
    async (event?: { preventDefault?: () => void }) => {
      event?.preventDefault?.();

      const validationErrors = runValidation(values);
      const hasErrors = Object.values(validationErrors).some(Boolean);
      if (hasErrors) {
        setErrors(validationErrors);
        const allTouched: FormTouched<T> = {};
        (Object.keys(values) as (keyof T)[]).forEach((k) => {
          allTouched[k] = true;
        });
        setTouched(allTouched);
        return;
      }

      setStatus("submitting");

      try {
        if (onSubmit) {
          await onSubmit(values);
        } else {
          await new Promise<void>((resolve) => setTimeout(resolve, demoDelayMs));
        }
        if (!alive.current) return;
        setStatus("success");
        onSuccess?.(values);
      } catch (err) {
        if (!alive.current) return;
        setStatus("error");
        onError?.(err);
      }
    },
    [values, runValidation, onSubmit, onSuccess, onError, demoDelayMs],
  );

  const reset = useCallback(() => {
    setValues(initialValues);
    setErrors({});
    setTouched({});
    setStatus("idle");
  }, [initialValues]);

  return {
    values,
    errors,
    touched,
    status,
    isSubmitting: status === "submitting",
    isSuccess: status === "success",
    isError: status === "error",
    setValue,
    setFieldTouched,
    fieldProps,
    handleSubmit,
    reset,
  };
}