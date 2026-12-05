import type { Metadata } from "next";
import { ContactBlock } from "@/components/Sections";
import { SiteFrame } from "@/components/SiteFrame";
import { getContacts } from "@/lib/data";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Contact",
};

export default async function ContactPage() {
  const contacts = await getContacts();
  return (
    <SiteFrame current="contact">
      <ContactBlock contacts={contacts} />
    </SiteFrame>
  );
}
