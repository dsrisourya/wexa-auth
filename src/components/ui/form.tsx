import React from 'react';
import { useForm, FormProvider, UseFormReturn, Controller } from 'react-hook-form';
import './form.css';

interface FormProps {
  children: React.ReactNode;
  form: UseFormReturn<any>;
}

interface FormFieldProps {
  name: string;
  control: any;
  render: (props: { field: any }) => React.ReactNode;
}

interface FormItemProps {
  children: React.ReactNode;
  className?: string;
}

interface FormLabelProps {
  children: React.ReactNode;
  className?: string;
}

interface FormControlProps {
  children: React.ReactNode;
}

interface FormMessageProps {
  className?: string;
}

const Form: React.FC<FormProps> = ({ children, form }) => {
  return (
    <FormProvider {...form}>
      {children}
    </FormProvider>
  );
};

const FormField: React.FC<FormFieldProps> = ({ name, control, render }) => {
  return (
    <Controller
      name={name}
      control={control}
      render={({ field }) => render({ field })}
    />
  );
};

const FormItem: React.FC<FormItemProps> = ({ children, className = '' }) => {
  return (
    <div className={`form-item ${className}`}>
      {children}
    </div>
  );
};

const FormLabel: React.FC<FormLabelProps> = ({ children, className = '' }) => {
  return (
    <label className={`form-label ${className}`}>
      {children}
    </label>
  );
};

const FormControl: React.FC<FormControlProps> = ({ children }) => {
  return <>{children}</>;
};

const FormMessage: React.FC<FormMessageProps> = ({ className = '' }) => {
  return <div className={`form-message ${className}`}></div>;
};

export { Form, FormField, FormItem, FormLabel, FormControl, FormMessage };
