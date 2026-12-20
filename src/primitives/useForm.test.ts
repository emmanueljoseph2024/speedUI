import { describe, expect, it, vi } from "vitest";
import { act, renderHook } from "@testing-library/react";
import { useForm } from "./useForm";

interface LoginValues {
  email: string;
  password: string;
}

const initialValues: LoginValues = {
  email: "",
  password: "",
};

const validate = (values: LoginValues): Partial<Record<keyof LoginValues, string>> => {
  const errors: Partial<Record<keyof LoginValues, string>> = {};
  if (!values.email) errors.email = "Email is required";
  else if (!values.email.includes("@")) errors.email = "Email is invalid";
  if (!values.password) errors.password = "Password is required";
  else if (values.password.length < 6) errors.password = "Password is too short";
  return errors;
};

describe("useForm", () => {
  it("starts idle with empty values", () => {
    const { result } = renderHook(() => useForm({ initialValues }));
    expect(result.current.status).toBe("idle");
    expect(result.current.values).toEqual(initialValues);
    expect(result.current.errors).toEqual({});
  });

  it("sets a field value and clears its error", () => {
    const { result } = renderHook(() => useForm({ initialValues, validate }));
    act(() => result.current.setValue("email", "bad"));
    act(() => result.current.setFieldTouched("email"));
    expect(result.current.errors.email).toBe("Email is invalid");
    act(() => result.current.setValue("email", "user@example.com"));
    expect(result.current.errors.email).toBeUndefined();
  });

  it("blocks submit when validation fails", async () => {
    const onSubmit = vi.fn();
    const { result } = renderHook(() =>
      useForm({ initialValues, validate, onSubmit }),
    );
    await act(async () => {
      await result.current.handleSubmit();
    });
    expect(onSubmit).not.toHaveBeenCalled();
    expect(result.current.errors.email).toBe("Email is required");
    expect(result.current.errors.password).toBe("Password is required");
    expect(result.current.status).toBe("idle");
  });

  it("runs onSubmit when validation passes", async () => {
    const onSubmit = vi.fn();
    const { result } = renderHook(() =>
      useForm({ initialValues, validate, onSubmit }),
    );
    act(() => {
      result.current.setValue("email", "user@example.com");
      result.current.setValue("password", "secret123");
    });
    await act(async () => {
      await result.current.handleSubmit();
    });
    expect(onSubmit).toHaveBeenCalledWith({
      email: "user@example.com",
      password: "secret123",
    });
    expect(result.current.status).toBe("success");
    expect(result.current.isSuccess).toBe(true);
  });

  it("uses demo mode when no onSubmit is provided", async () => {
    const onSuccess = vi.fn();
    const { result } = renderHook(() =>
      useForm({
        initialValues: { email: "user@example.com", password: "secret123" },
        demoDelayMs: 10,
        onSuccess,
      }),
    );
    await act(async () => {
      await result.current.handleSubmit();
    });
    expect(onSuccess).toHaveBeenCalled();
    expect(result.current.status).toBe("success");
  });

  it("transitions to error when onSubmit rejects", async () => {
    const onError = vi.fn();
    const onSubmit = vi.fn().mockRejectedValue(new Error("boom"));
    const { result } = renderHook(() =>
      useForm({
        initialValues: { email: "user@example.com", password: "secret123" },
        onSubmit,
        onError,
      }),
    );
    await act(async () => {
      await result.current.handleSubmit();
    });
    expect(result.current.status).toBe("error");
    expect(result.current.isError).toBe(true);
    expect(onError).toHaveBeenCalled();
  });

  it("reset clears values, errors, and status", async () => {
    const { result } = renderHook(() =>
      useForm({
        initialValues: { email: "user@example.com", password: "secret123" },
        demoDelayMs: 10,
      }),
    );
    await act(async () => {
      await result.current.handleSubmit();
    });
    expect(result.current.status).toBe("success");
    act(() => result.current.reset());
    expect(result.current.status).toBe("idle");
    expect(result.current.values).toEqual({
      email: "user@example.com",
      password: "secret123",
    });
  });
});