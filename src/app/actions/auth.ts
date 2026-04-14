"use server";

import { signIn } from "@/auth";
import prisma from "@/lib/prisma";
import bcrypt from "bcryptjs";
import { AuthError } from "next-auth";
import { RegisterSchema, LoginSchema } from "@/lib/validations/auth.schema";
import { ActionResult } from "@/lib/types";

export async function register(prevState: any, formData: FormData): Promise<ActionResult> {
  const rawData = Object.fromEntries(formData);
  const validated = RegisterSchema.safeParse(rawData);

  if (!validated.success) {
    return { 
      success: false, 
      error: "Validasi gagal", 
      fieldErrors: validated.error.flatten().fieldErrors 
    };
  }

  try {
    const { name, email, password } = validated.data;
    const hashedPassword = await bcrypt.hash(password, 12);

    const existingUser = await prisma.user.findUnique({ where: { email } });
    if (existingUser) {
      return { success: false, error: "Email sudah terdaftar" };
    }

    await prisma.user.create({
      data: { name, email, password: hashedPassword, role: "USER" },
    });

    return { success: true, message: "Pendaftaran berhasil, silakan login." };
  } catch (error) {
    console.error("Registration error:", error);
    return { success: false, error: "Terjadi kesalahan saat pendaftaran" };
  }
}

export async function login(prevState: any, formData: FormData): Promise<ActionResult> {
  const rawData = Object.fromEntries(formData);
  const validated = LoginSchema.safeParse(rawData);

  if (!validated.success) {
    return { 
      success: false, 
      error: "Email atau password tidak valid", 
      fieldErrors: validated.error.flatten().fieldErrors 
    };
  }

  try {
    await signIn("credentials", {
      ...validated.data,
      redirect: false,
    });
    return { success: true };
  } catch (error) {
    if (error instanceof AuthError) {
      switch (error.type) {
        case "CredentialsSignin":
          return { success: false, error: "Email atau password salah" };
        default:
          return { success: false, error: "Terjadi kesalahan sistem" };
      }
    }
    return { success: false, error: "Terjadi kesalahan yang tidak terduga" };
  }
}
