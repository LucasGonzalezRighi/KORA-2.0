'use client';

import { Star } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { toast } from 'sonner';

import { adminCopy } from '@/i18n/dictionaries/admin';
import { cn } from '@/utils/cn';

import { useAdminError } from '../../hooks/useAdminError';
import { adminApi } from '../../services/adminApi';

const copy = adminCopy.list;

/**
 * La ★ de la lista: destaca la nota en la portada del blog y desmarca la
 * anterior, en el acto. Solo en notas publicadas.
 */
export function FeatureToggle({
  postId,
  featured,
  published,
}: {
  postId: string;
  featured: boolean;
  published: boolean;
}) {
  const router = useRouter();
  const onError = useAdminError();
  const [busy, setBusy] = useState(false);

  const label = featured ? copy.isFeatured : published ? copy.feature : copy.featureOnlyPublished;

  const feature = async () => {
    setBusy(true);
    try {
      await adminApi.feature(postId);
      toast.success(copy.featureDone);
      router.refresh();
    } catch (error) {
      onError(error);
    } finally {
      setBusy(false);
    }
  };

  return (
    <button
      type="button"
      onClick={feature}
      disabled={featured || !published || busy}
      aria-pressed={featured}
      aria-label={label}
      title={label}
      className="grid size-9 place-items-center rounded-pill transition-colors focus-visible:shadow-focus focus-visible:outline-none enabled:hover:bg-accent-wash disabled:cursor-default"
    >
      <Star
        aria-hidden
        className={cn(
          'size-5',
          featured
            ? 'fill-accent-mark text-accent-mark'
            : published
              ? 'text-body'
              : 'text-hairline',
        )}
      />
    </button>
  );
}
