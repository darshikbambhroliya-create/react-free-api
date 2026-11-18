import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useForm, type SubmitHandler } from "react-hook-form";
import { authService } from "../service/authService";

type FormValues = {
  name: string;
  email: string;
  password: string;
};

function register() {
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({
    defaultValues: { name: "", email: "", password: "" },
  });

  const onSubmit: SubmitHandler<FormValues> = async (data) => {
    try {
      await authService.register(data);
      navigate({ to: "/" });
    } catch (error) {
      console.log(error.response?.data?.message || "Registration failed");
    }
  };
  return (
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
      <label htmlFor="Username">UserName</label>
      <input
        id="username"
        type="text"
        aria-invalid={errors.name ? "true" : "false"}
        {...register("name", { required: "username is required" })}
      />
      {errors.name && <p role="alert">{errors.name.message}</p>}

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
  );
}

export default register;
export const Route = createFileRoute("/register")({
  component: register,
});
