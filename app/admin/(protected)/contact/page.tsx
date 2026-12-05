import { ContactManager } from "@/components/admin/ContactManager";
import { addContact, deleteContact, reorderContact, updateContact } from "@/lib/actions/contacts";
import { getContacts } from "@/lib/data";

export const dynamic = "force-dynamic";

export default async function AdminContactPage() {
  const contacts = await getContacts();
  return (
    <ContactManager
      contacts={contacts}
      onAdd={addContact}
      onUpdate={updateContact}
      onDelete={deleteContact}
      onReorder={reorderContact}
    />
  );
}
