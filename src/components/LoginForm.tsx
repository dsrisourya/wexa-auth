import React, { memo } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import * as z from "zod";
import { cn } from "../utils/cn";

import { Button, Input, PasswordInput } from "./ui";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Checkbox } from "./ui/checkbox";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "./ui/form";
import { Label } from "./ui/label";

import './LoginForm.css';

const formSchema = z.object({
  remember: z.boolean().optional(),
  password: z.string().trim().min(1, "Password is required"),
  email: z.string().trim().email({ message: "Email is required" }).toLowerCase(),
});

interface LoginFormProps {
  onLogin: (email: string, password: string) => void;
}

const LoginForm: React.FC<LoginFormProps> = ({ onLogin }) => {
  const form = useForm<z.infer<typeof formSchema>>({
    mode: "onChange",
    resolver: zodResolver(formSchema),
  });

  const {
    watch,
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = form;

  const submit = async (formData: z.infer<typeof formSchema>) => {
    try {
      await onLogin(formData.email, formData.password);
      toast.success("Login successful!");
    } catch (error) {
      toast.error("Login failed. Please check your credentials.");
    }
  };

  return (
    <div className="login-container">
      <Card className="login-card">
        <div className="login-header">
          <CardHeader className="pb-8 space-y-2">
            <CardTitle className="text-3xl font-medium text-text-inverse-default">
              Welcome back!
            </CardTitle>
            <CardDescription className="text-base font-normal text-text-inverse-subtle">
              Don't have an account yet?{" "}
              <a href="#" className="text-text-link">
                Sign up
              </a>
            </CardDescription>
          </CardHeader>
        </div>
        
        <CardContent>
          <Form {...form}>
            <form onSubmit={handleSubmit(submit)} className="space-y-4">
              <FormField
                name="email"
                control={control}
                render={({ field }) => (
                  <FormItem className="space-y-1.5">
                    <FormControl>
                      <Input
                        label="Email"
                        labelClassName="text-sm text-text-inverse-subtlest font-medium"
                        {...field}
                        className="p-2 text-sm bg-none rounded-xl border text-text-inverse-default bg-input-container"
                        placeholder="Enter your email address"
                        error={errors.email?.message}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                name="password"
                control={control}
                render={({ field }) => (
                  <FormItem className="space-y-0">
                    <Label className="text-sm font-medium text-text-inverse-subtlest">
                      Password
                    </Label>
                    <FormControl>
                      <PasswordInput
                        {...field}
                        className="p-2 text-sm rounded-xl text-text-inverse-default bg-input-container"
                        placeholder="Enter your password"
                        error={errors.password?.message}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                name="remember"
                control={control}
                render={({ field }) => (
                  <FormItem className="pb-4">
                    <div className="flex justify-between items-center mt-2">
                      <div className="flex items-center space-x-2">
                        <FormControl>
                          <Checkbox
                            checked={field.value}
                            className="rounded-md size-6"
                            onCheckedChange={field.onChange}
                          />
                        </FormControl>
                        <FormLabel className="text-sm font-normal text-text-inverse-default">
                          Remember me
                        </FormLabel>
                      </div>
                      <a
                        href="#"
                        className="text-sm font-normal text-text-link"
                      >
                        Forgot Password?
                      </a>
                    </div>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <Button
                type="submit"
                variant="app-base"
                isLoading={isSubmitting}
                disabled={isSubmitting || !!errors.password || !!errors.email}
                className={cn(
                  "rounded-full py-2 text-sm w-full h-12 text-white",
                  !((watch("email") || "").length > 0 || (watch("password") || "").length > 0) &&
                    "bg-surface-interactive-disabled/100 text-text-inverse-subtlest hover:bg-surface-interactive-disabled/100"
                )}
              >
                Log in
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  );
};

export default memo(LoginForm);
