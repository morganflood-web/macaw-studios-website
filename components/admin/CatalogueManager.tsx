"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import type { CatalogueItem } from "@/lib/data";
import type { ActionResult } from "@/lib/actions/types";

type Props = {
  heading: string;
  noun: string;
  items: CatalogueItem[];
  onAdd: (formData: FormData) => Promise<ActionResult>;
  onUpdate: (formData: FormData) => Promise<ActionResult>;
  onDelete: (formData: FormData) => Promise<ActionResult>;
  onReorder: (formData: FormData) => Promise<ActionResult>;
};

export function CatalogueManager({ heading, noun, items, onAdd, onUpdate, onDelete, onReorder }: Props) {
  const router = useRouter();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);
  const [formKey, setFormKey] = useState(0);

  async function run(task: () => Promise<ActionResult>, reset?: () => void) {
    setError(null);
    setPending(true);
    try {
      const result = await task();
      if (!result.ok) {
        setError(result.error);
        return;
      }
      reset?.();
      setEditingId(null);
      router.refresh();
    } catch {
      setError("Something went wrong. Try again.");
    } finally {
      setPending(false);
    }
  }

  return (
    <div className="space-y-6">
      <h1 className="font-display text-3xl text-[#050000]">{heading}</h1>
      {error ? (
        <p role="alert" className="border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-800">
          {error}
        </p>
      ) : null}

      <section className="border border-neutral-200 bg-white p-5">
        <h2 className="font-display text-xl">Add {noun}</h2>
        <ItemForm
          key={formKey}
          pending={pending}
          submitLabel={`Add ${noun}`}
          onSubmit={(formData, form) =>
            run(
              () => onAdd(formData),
              () => {
                form.reset();
                setFormKey((value) => value + 1);
              },
            )
          }
        />
      </section>

      <section className="border border-neutral-200 bg-white p-5">
        <h2 className="font-display text-xl">
          Current {heading.toLowerCase()} ({items.length})
        </h2>
        {items.length === 0 ? (
          <p className="mt-4 text-sm text-[#5c5757]">None yet.</p>
        ) : (
          <ul className="mt-4 divide-y divide-neutral-200">
            {items.map((item, index) => (
              <li key={item.id} className="py-4">
                {editingId === item.id ? (
                  <ItemForm
                    item={item}
                    pending={pending}
                    submitLabel="Save"
                    onCancel={() => setEditingId(null)}
                    onSubmit={(formData) => run(() => onUpdate(formData))}
                  />
                ) : (
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                    <img src={item.imageUrl} alt="" className="h-16 w-16 shrink-0 object-cover" />
                    <div className="min-w-0 flex-1">
                      <p className="font-medium">{item.title}</p>
                      <p className="truncate text-sm text-[#5c5757]">{item.href}</p>
                      <p className="text-xs text-[#5c5757]">Order {item.sortOrder}</p>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <button
                        type="button"
                        disabled={pending || index === 0}
                        className="border border-neutral-300 px-2 py-1 text-sm disabled:opacity-40"
                        onClick={() => {
                          const formData = new FormData();
                          formData.set("id", item.id);
                          formData.set("direction", "up");
                          void run(() => onReorder(formData));
                        }}
                      >
                        Up
                      </button>
                      <button
                        type="button"
                        disabled={pending || index === items.length - 1}
                        className="border border-neutral-300 px-2 py-1 text-sm disabled:opacity-40"
                        onClick={() => {
                          const formData = new FormData();
                          formData.set("id", item.id);
                          formData.set("direction", "down");
                          void run(() => onReorder(formData));
                        }}
                      >
                        Down
                      </button>
                      <button
                        type="button"
                        className="border border-neutral-300 px-2 py-1 text-sm"
                        onClick={() => {
                          setError(null);
                          setEditingId(item.id);
                        }}
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        className="border border-red-700 px-2 py-1 text-sm text-red-700"
                        onClick={() => {
                          if (!confirm(`Delete “${item.title}”?`)) return;
                          const formData = new FormData();
                          formData.set("id", item.id);
                          void run(() => onDelete(formData));
                        }}
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                )}
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}

function ItemForm({
  item,
  pending,
  submitLabel,
  onSubmit,
  onCancel,
}: {
  item?: CatalogueItem;
  pending: boolean;
  submitLabel: string;
  onSubmit: (formData: FormData, form: HTMLFormElement) => void;
  onCancel?: () => void;
}) {
  const [imageUrl, setImageUrl] = useState(item?.imageUrl ?? "");
  const [uploading, setUploading] = useState(false);
  const [localError, setLocalError] = useState<string | null>(null);

  async function uploadFile(file: File) {
    setLocalError(null);
    setUploading(true);
    try {
      const body = new FormData();
      body.set("file", file);
      const response = await fetch("/api/upload", { method: "POST", body });
      const data = (await response.json().catch(() => ({}))) as { url?: string; error?: string };
      if (!response.ok || !data.url) {
        setLocalError(data.error || "Upload failed.");
        return;
      }
      setImageUrl(data.url);
    } catch {
      setLocalError("Upload failed.");
    } finally {
      setUploading(false);
    }
  }

  return (
    <form
      className="mt-4 grid gap-3"
      onSubmit={(event) => {
        event.preventDefault();
        const form = event.currentTarget;
        const formData = new FormData(form);
        formData.set("imageUrl", imageUrl);
        if (!imageUrl) {
          setLocalError("Add a cover image.");
          return;
        }
        onSubmit(formData, form);
      }}
    >
      {item ? <input type="hidden" name="id" value={item.id} /> : null}
      <label className="block text-sm">
        Title
        <input
          name="title"
          required
          defaultValue={item?.title}
          className="mt-1 w-full border border-neutral-300 px-3 py-2"
        />
      </label>
      <label className="block text-sm">
        Link URL
        <input
          name="href"
          required
          defaultValue={item?.href}
          placeholder="https://"
          className="mt-1 w-full border border-neutral-300 px-3 py-2"
        />
      </label>
      <label className="block text-sm">
        Cover image
        <input
          type="file"
          accept="image/jpeg,image/png,image/webp,image/gif"
          className="mt-1 block w-full text-sm"
          onChange={(event) => {
            const file = event.target.files?.[0];
            if (file) void uploadFile(file);
          }}
        />
      </label>
      <label className="block text-sm">
        Or paste an image URL
        <input
          value={imageUrl}
          onChange={(event) => setImageUrl(event.target.value)}
          placeholder="/images/cover.jpg or https://"
          className="mt-1 w-full border border-neutral-300 px-3 py-2"
        />
      </label>
      {imageUrl ? <img src={imageUrl} alt="" className="h-24 w-24 object-cover" /> : null}
      <label className="block text-sm">
        Sort order
        <input
          name="sortOrder"
          inputMode="numeric"
          defaultValue={item?.sortOrder ?? ""}
          placeholder="Leave blank to add at the end"
          className="mt-1 w-full border border-neutral-300 px-3 py-2"
        />
      </label>
      {localError ? <p className="text-sm text-red-700">{localError}</p> : null}
      <div className="flex gap-2">
        <button
          type="submit"
          disabled={pending || uploading}
          className="bg-[#111] px-4 py-2 text-sm text-white disabled:opacity-50"
        >
          {uploading ? "Uploading…" : pending ? "Saving…" : submitLabel}
        </button>
        {onCancel ? (
          <button type="button" onClick={onCancel} className="border border-neutral-300 px-4 py-2 text-sm">
            Cancel
          </button>
        ) : null}
      </div>
    </form>
  );
}
