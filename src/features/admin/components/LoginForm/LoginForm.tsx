'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';

import { Button } from '@/components/atoms/Button';
import { ROUTES_ADMIN } from '@/constants/routes.admin';
import { adminCopy } from '@/i18n/dictionaries/admin';

import { errorCode, errorMessage } from '../../hooks/useAdminError';
import { adminApi } from '../../services/adminApi';
import { TextField } from '../Field';

const copy = adminCopy.login;

const loginSchema = z.object({
  email: z.string().trim().min(1, copy.required),
  password: z.string().min(1, copy.required),
});

type LoginInput = z.infer<typeof loginSchema>;

export function LoginForm() {
  const router = useRouter();
  const [failure, setFailure] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginInput>({ resolver: zodResolver(loginSchema) });

  const onSubmit = handleSubmit(async (values) => {
    setFailure(null);
    try {
      const { mustChangePassword } = await adminApi.login(values);
      router.replace(mustChangePassword ? ROUTES_ADMIN.password : ROUTES_ADMIN.home);
      router.refresh();
    } catch (error) {
      setFailure(errorMessage(errorCode(error)));
    }
  });

  return (
    <form onSubmit={onSubmit} noValidate className="flex flex-col gap-5">
      <TextField
        label={copy.email}
        type="email"
        autoComplete="username"
        error={errors.email?.message}
        {...register('email')}
      />
      <TextField
        label={copy.password}
        type="password"
        autoComplete="current-password"
        error={errors.password?.message}
        {...register('password')}
      />

      {failure ? (
        <p role="alert" className="rounded-input bg-danger-wash px-3 py-2 text-sm text-danger">
          {failure}
        </p>
      ) : null}

      <Button type="submit" variant="solid" size="lg" disabled={isSubmitting}>
        {isSubmitting ? copy.submitting : copy.submit}
      </Button>
    </form>
  );
}
