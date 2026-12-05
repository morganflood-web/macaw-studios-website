"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import type { Contact } from "@/lib/data";
import type { ActionResult } from "@/lib/actions/types";

type Props = {
  contacts: Contact[];
  onAdd: (formData: FormData) => Promise<ActionResult>;
  onUpdate: (formData: FormData) => Promise<ActionResult>;
  onDelete: (formData: FormData) => Promise<ActionResult>;
  onReorder: (formData: FormData) => Promise<ActionResult>;
};

export function ContactManager({ contacts, onAdd, onUpdate, onDelete, onReorder }: Props) {
  const router = useRouter();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  async function run(task: () => Promise<ActionResult>) {
    setError(null);
    setPending(true);
    try {
      const result = await task();
      if (!result.ok) {
        setError(result.error);
        return;
      }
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
      <div>
        <h1 className="font-display text-3xl text-[#050000]">Contact</h1>
        <p className="mt-2 text-sm text-[#5c5757]">
          Names and emails on the public contact page. Social links stay on the site header and footer.
        </p>
      </div>
      {error ? (
        <p role="alert" className="border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-800">
          {error}
        </p>
      ) : null}

      <section className="border border-neutral-200 bg-white p-5">
        <h2 className="font-display text-xl">Add person</h2>
        <ContactForm
          pending={pending}
          submitLabel="Add person"
          onSubmit={(formData, form) =>
            run(async () => {
              const result = await onAdd(formData);
              if (result.ok) form.reset();
              return result;
            })
          }
        />
      </section>

      <section className="border border-neutral-200 bg-white p-5">
        <h2 className="font-display text-xl">People ({contacts.length})</h2>
        <ul className="mt-4 divide-y divide-neutral-200">
          {contacts.map((contact, index) => (
            <li key={contact.id} className="py-4">
              {editingId === contact.id ? (
                <ContactForm
                  contact={contact}
                  pending={pending}
                  submitLabel="Save"
                  onCancel={() => setEditingId(null)}
                  onSubmit={(formData) => run(() => onUpdate(formData))}
                />
              ) : (
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="font-medium">{contact.name}</p>
                    <p className="text-sm text-[#5c5757]">{contact.email}</p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      disabled={pending || index === 0}
                      className="border border-neutral-300 px-2 py-1 text-sm disabled:opacity-40"
                      onClick={() => {
                        const formData = new FormData();
                        formData.set("id", contact.id);
                        formData.set("direction", "up");
                        void run(() => onReorder(formData));
                      }}
                    >
                      Up
                    </button>
                    <button
                      type="button"
                      disabled={pending || index === contacts.length - 1}
                      className="border border-neutral-300 px-2 py-1 text-sm disabled:opacity-40"
                      onClick={() => {
                        const formData = new FormData();
                        formData.set("id", contact.id);
                        formData.set("direction", "down");
                        void run(() => onReorder(formData));
                      }}
                    >
                      Down
                    </button>
                    <button type="button" className="border border-neutral-300 px-2 py-1 text-sm" onClick={() => setEditingId(contact.id)}>
                      Edit
                    </button>
                    <button
                      type="button"
                      className="border border-red-700 px-2 py-1 text-sm text-red-700"
                      onClick={() => {
                        if (!confirm(`Remove ${contact.name}?`)) return;
                        const formData = new FormData();
                        formData.set("id", contact.id);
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
      </section>
    </div>
  );
}

function ContactForm({
  contact,
  pending,
  submitLabel,
  onSubmit,
  onCancel,
}: {
  contact?: Contact;
  pending: boolean;
  submitLabel: string;
  onSubmit: (formData: FormData, form: HTMLFormElement) => void;
  onCancel?: () => void;
}) {
  return (
    <form
      className="mt-4 grid gap-3"
      onSubmit={(event) => {
        event.preventDefault();
        onSubmit(new FormData(event.currentTarget), event.currentTarget);
      }}
    >
      {contact ? <input type="hidden" name="id" value={contact.id} /> : null}
      <label className="block text-sm">
        Name
        <input name="name" required defaultValue={contact?.name} className="mt-1 w-full border border-neutral-300 px-3 py-2" />
      </label>
      <label className="block text-sm">
        Email
        <input
          name="email"
          type="email"
          required
          defaultValue={contact?.email}
          className="mt-1 w-full border border-neutral-300 px-3 py-2"
        />
      </label>
      <label className="block text-sm">
        Sort order
        <input
          name="sortOrder"
          inputMode="numeric"
          defaultValue={contact?.sortOrder ?? ""}
          placeholder="Leave blank to add at the end"
          className="mt-1 w-full border border-neutral-300 px-3 py-2"
        />
      </label>
      <div className="flex gap-2">
        <button type="submit" disabled={pending} className="bg-[#111] px-4 py-2 text-sm text-white disabled:opacity-50">
          {pending ? "Saving…" : submitLabel}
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
