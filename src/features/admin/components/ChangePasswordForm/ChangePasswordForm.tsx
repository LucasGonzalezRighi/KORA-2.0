'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import { z } from 'zod';

import { Button } from '@/components/atoms/Button';
import { ROUTES_ADMIN } from '@/constants/routes.admin';
import { adminCopy } from '@/i18n/dictionaries/admin';
import { PASSWORD_MIN_LENGTH } from '@/server/auth/password-rules';

import { errorCode, useAdminError } from '../../hooks/useAdminError';
import { adminApi } from '../../services/adminApi';
import { TextField } from '../Field';

const copy = adminCopy.password;

const passwordSchema = z
  .object({
    current: z.string().min(1, adminCopy.login.required),
    next: z.string().min(PASSWORD_MIN_LENGTH, copy.tooShort),
    confirm: z.string(),
  })
  .refine((values) => values.next === values.confirm, {
    path: ['confirm'],
    message: copy.mismatch,
  })
  .refine((values) => values.next !== values.current, {
    path: ['next'],
    message: copy.sameAsCurrent,
  });

type PasswordInput = z.infer<typeof passwordSchema>;

/**
 * Cambio de contraseña. Con la temporal puesta es obligatorio y no hay a
 * dónde volver: el resto del panel está cerrado hasta cambiarla.
 */
export function ChangePasswordForm({ mustChange }: { mustChange: boolean }) {
  const router = useRouter();
  const onError = useAdminError();
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<PasswordInput>({ resolver: zodResolver(passwordSchema) });

  const onSubmit = handleSubmit(async ({ current, next }) => {
    try {
      await adminApi.changePassword({ current, next });
      toast.success(copy.success);
      router.replace(ROUTES_ADMIN.home);
      router.refresh();
    } catch (error) {
      if (errorCode(error) === 'INVALID_CREDENTIALS') {
        setError('current', { message: adminCopy.errors.INVALID_CREDENTIALS });
        return;
      }
      onError(error);
    }
  });

  return (
    <form onSubmit={onSubmit} noValidate className="flex flex-col gap-5">
      {mustChange ? <p className="text-sm leading-relaxed text-body">{copy.mustChange}</p> : null}

      <TextField
        label={mustChange ? copy.currentTemporary : copy.current}
        type="password"
        autoComplete="current-password"
        error={errors.current?.message}
        {...register('current')}
      />
      <TextField
        label={copy.next}
        type="password"
        autoComplete="new-password"
        help={copy.hint}
        error={errors.next?.message}
        {...register('next')}
      />
      <TextField
        label={copy.confirm}
        type="password"
        autoComplete="new-password"
        error={errors.confirm?.message}
        {...register('confirm')}
      />

      <div className="flex flex-wrap items-center gap-4">
        <Button type="submit" variant="solid" size="lg" disabled={isSubmitting}>
          {isSubmitting ? copy.submitting : copy.submit}
        </Button>
        {mustChange ? null : (
          <Link href={ROUTES_ADMIN.home} className="text-sm text-body underline underline-offset-4">
            {copy.back}
          </Link>
        )}
      </div>
    </form>
  );
}
