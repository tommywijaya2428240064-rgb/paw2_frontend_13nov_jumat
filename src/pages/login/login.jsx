import { zodResolver } from '@hookform/resolvers/zod';
import React, { useState } from 'react'
import { useForm } from 'react-hook-form';
import loginSchema from './schemas/login-schema';
import http from "../../utils/http";
import { useNavigate } from "react-router";

const Login = () => {
     const navigate = useNavigate();
     const [message, setMessage] = useState("");
     const [isSuccess, setIsSuccess] = useState(false);

     const {
        register,
        handleSubmit,
        setError,
        formState: { errors, isSubmitting },
      } = useForm({ resolver: zodResolver(loginSchema) });

      const onSubmit = async (data) => {
    setMessage("");

    try {
      const response = await http.post("/login", {
        email: data.email,
        password: data.password,
      });

      if (response.status === 200) {
        localStorage.setItem("paw2-auth", response.data?.data?.access_token)
        localStorage.setItem("paw2-user", JSON.stringify(response.data?.data?.user))
        //paw2-user

        setIsSuccess(true);
        setMessage("Login berhasil!");

        console.log(response.data);
        navigate("/home");
      }

    } catch (error) {
      console.error(error);

      setIsSuccess(false);

      const apiErrors = error.response?.data?.errors;

      if (apiErrors) {
        for (const field in apiErrors) {
          setError(field, {
            message: apiErrors[field]
          });
        }
      }

      setMessage(
        error.response?.data?.message || "Login gagal! Email atau password salah."
      );
    }
  };

   return (
    <div className="flex w-full items-center justify-center">
      <div className="card card-border card-md min-w-md">
        <div className="card-body">
          <h2 className="card-title">Selamat Datang</h2>
          <p>Silahkan Lengkapi Form Dibawah Ini</p>

          <form onSubmit={handleSubmit(onSubmit)}>
            <label className="floating-label flex flex-col">
              <span>Email</span>
              <input
                type="text"
                placeholder="Masukkan Email Kamu"
                className="input input-md"
                {...register("email")}
              />
              {errors.email && (
                <p className="text-red-700">{errors.email.message}</p>
              )}
            </label>

            <label className="floating-label flex flex-col">
              <span>Password</span>
              <input
                type="password"
                placeholder="Masukkan Password Kamu"
                className="input input-md"
                {...register("password")}
              />
              {errors.password && (
                <p className="text-red-700">{errors.password.message}</p>
              )}
            </label>

            {message && (
              <p className={isSuccess ? "text-green-700" : "text-red-700"}>
                {message}
              </p>
            )}

            <button
              type="submit"
              className="btn btn-primary"
              disabled={isSubmitting}
            >
              {isSubmitting ? <span className="loading loading-spinner loading-sm"></span> : "Login"}
            </button>
            <button type="reset" className="btn btn-outline">
              Reset
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Login