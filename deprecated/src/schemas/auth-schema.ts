import { z } from "zod";

export const passwordSchema = z
  .string()
  .nonempty({
    message: "Please enter password.",
  })
  .regex(/^.{8,20}$/, {
    message: "Please ensure the password is between 8 and 20 characters long.",
  })
  .regex(/(?=.*[A-Z])/, {
    message: "Please include at least one uppercase letter.",
  })
  .regex(/(?=.*[a-z])/, {
    message: "Please include at least one lowercase letter.",
  })
  .regex(/(?=.*\d)/, {
    message: "Please include at least one numeric digit.",
  })
  .regex(/[$&+,:;=?@#|'<>.^*()%!-]/, {
    message: "Please include at least one special character.",
  });

export const loginFormSchema = z.object({
  email: z
    .string()
    .nonempty({
      message: "Please enter email address.",
    })
    .email({
      message: "Please enter a valid email address.",
    }),
  password: passwordSchema,
});

export type LoginFormValues = z.infer<typeof loginFormSchema>;

export const signupFormSchema = z
  .object({
    name: z
      .string()
      .nonempty({
        message: "Please enter name.",
      })
      .min(2, {
        message: "Please ensure the name contains a minimum of two characters.",
      }),
    email: z
      .string()
      .nonempty({
        message: "Please enter email address.",
      })
      .email({
        message: "Please enter a valid email address.",
      }),
    password: passwordSchema,
    confirmPassword: passwordSchema,
  })
  .superRefine((values, ctx) => {
    if (values.password !== values.confirmPassword) {
      return ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "Please ensure the passwords match exactly.",
        path: ["confirmPassword"],
      });
    }
  });

export type SignupFormValues = z.infer<typeof signupFormSchema>;

export const verifyAccountFormSchema = z.object({
  code: z
    .string()
    .nonempty({
      message: "Please enter the verification code.",
    })
    .length(6, {
      message: "Verification code must be 6 characters long.",
    }),
});

export type VerifyAccountFormValues = z.infer<typeof verifyAccountFormSchema>;

export const forgotPasswordFormSchema = z.object({
  email: z
    .string()
    .nonempty({
      message: "Please enter your email address.",
    })
    .email({
      message: "Please enter a valid email address.",
    }),
});

export type ForgotPasswordFormValues = z.infer<typeof forgotPasswordFormSchema>;

export const resetPasswordFormSchema = z
  .object({
    code: z
      .string()
      .nonempty({
        message: "Please enter the verification code.",
      })
      .length(6, {
        message: "Verification code must be 6 characters long.",
      }),
    password: passwordSchema,
    confirmPassword: passwordSchema,
  })
  .superRefine((values, ctx) => {
    if (values.password !== values.confirmPassword) {
      return ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "Please ensure the passwords match exactly.",
        path: ["confirmPassword"],
      });
    }
  });

export type ResetPasswordFormValues = z.infer<typeof resetPasswordFormSchema>;
