'use client';

import { Plus } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

import { Button } from '@/components/atoms/Button';
import { ROUTES_ADMIN } from '@/constants/routes.admin';
import { POST_TEMPLATES, type PostTemplate } from '@/features/blog/model';
import { adminCopy } from '@/i18n/dictionaries/admin';

import { useAdminError } from '../../hooks/useAdminError';
import { adminApi } from '../../services/adminApi';
import { Dialog } from '../Dialog/Dialog';

const copy = adminCopy.newPost;

/** "Nueva nota": pregunta la plantilla, crea el borrador y abre el editor. */
export function NewPostButton() {
  const router = useRouter();
  const onError = useAdminError();
  const [open, setOpen] = useState(false);
  const [creating, setCreating] = useState<PostTemplate | null>(null);

  const create = async (template: PostTemplate) => {
    setCreating(template);
    try {
      const { id } = await adminApi.createPost(template);
      router.push(ROUTES_ADMIN.post(id));
    } catch (error) {
      onError(error);
      setCreating(null);
    }
  };

  return (
    <>
      <Button
        variant="solid"
        onClick={() => setOpen(true)}
        trailingIcon={<Plus aria-hidden className="size-4" />}
      >
        {copy.button}
      </Button>

      <Dialog open={open} title={copy.title} onClose={() => !creating && setOpen(false)}>
        <p className="text-sm text-muted">{copy.note}</p>
        <div className="flex flex-col gap-3">
          {POST_TEMPLATES.map((template) => (
            <button
              key={template}
              type="button"
              disabled={creating !== null}
              onClick={() => create(template)}
              className="flex flex-col gap-1 rounded-card border border-hairline px-4 py-3 text-left transition-colors hover:border-ink hover:bg-canvas focus-visible:shadow-focus focus-visible:outline-none disabled:opacity-55"
            >
              <span className="font-medium text-heading">
                {creating === template ? copy.creating : adminCopy.templates[template].label}
              </span>
              <span className="text-sm text-body">{adminCopy.templates[template].description}</span>
            </button>
          ))}
        </div>
        <Button
          size="sm"
          className="self-end"
          onClick={() => setOpen(false)}
          disabled={creating !== null}
        >
          {copy.cancel}
        </Button>
      </Dialog>
    </>
  );
}
