import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useForm } from "react-hook-form";
import { authService } from "../service/authService";
type FormValues = {
  email: string;
  password: string;
};
function login() {
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({
    defaultValues: { email: "", password: "" },
  });
  const onSubmit = async (data: FormValues) => {
    await authService.login(data);
    navigate({ to: "/profile" });
  };
  return (
    <>
      <form onSubmit={handleSubmit(onSubmit)}>
        <label htmlFor="email">Email</label>
        <input
          id="email"
          type="email"
          aria-invalid={errors.email ? "true" : "false"}
          {...register("email", { required: "Email is required" })}
        />
        {errors.email && <p role="alert">{errors.email.message}</p>}
        <br />
        <br />
        <label htmlFor="password">Password</label>
        <input
          id="password"
          type="password"
          aria-invalid={errors.password ? "true" : "false"}
          {...register("password", { required: "username is required" })}
        />
        {errors.password && <p role="alert">{errors.password.message}</p>}

        <button type="submit">Submit</button>
      </form>
    </>
  );
}

export default login;

export const Route = createFileRoute("/login")({ component: login });
