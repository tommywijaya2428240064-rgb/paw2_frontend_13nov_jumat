import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import registerSchema from "./schemas/register-schema";
import { useState } from "react";
import { promise } from "zod";
import http from "../../utils/http";
import { useNavigate } from "react-router";


const Register = () => {
  const navigate = useNavigate()


  const [isSubmit, setIsSubmit] = useState(false);
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm({ resolver: zodResolver(registerSchema) });

  const onSubmit = async (data) => {
    setIsSubmit(true);

    console.log(data);

    try {
      const response = await http.post("/register", {
        name : data.name,
        email: data.email,
        password: data.password
      })

      if (response.status === 201) {
         navigate('/login')
      }
      
      console.log(response.data)
    } catch (error) {
      console.error(error)

       const apiErrors = error.response?.data?.errors

       if(apiErrors) {
        for(const field in apiErrors){
           setError(field,{
            message : apiErrors[field]
           })

        }
        return
      }
    } finally {
      setIsSubmit(false)
    }
  };

  return (
    <div className="flex w-full items-center justify-center">
      <div className="card card-border card-md min-w-md">
        <div className="card-body">
          <h2 className="card-title">Selamat Datang</h2>
          <p>Silahkan Lengkapi Form Dibawah Ini</p>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            <label className="floating-label flex flex-col">
              <span>Full Name</span>
              <input
                type="text"
                placeholder="Masukkan Nama Kamu"
                className="input input-md"
                {...register("name")}
              />
              {errors.name && (
                <p className="text-red-700">{errors.name.message}</p>
              )}
            </label>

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
                type="text"
                placeholder="Masukkan Password Kamu"
                className="input input-md"
                {...register("password")}
              />
              {errors.password && (
                <p className="text-red-700">{errors.password.message}</p>
              )}
            </label>
            <button
              type="submit"
              className="btn btn-primary"
              disabled={isSubmit}
            >
              {isSubmit ? (
                <span className="loading loading-spinner loading-sm"></span>
              ) : (
                "Buat Akun"
              )}
            </button>
            <button type="reset" className="btn btn-outline">
              Reset
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Register;