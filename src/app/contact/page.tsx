import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import Contact from "@/components/Contact";
import Faq from "@/components/Faq";

export const metadata: Metadata = {
  title: "Contact",
  description: "Talk to us at ArgusLane to scope your AI work and get a proposal.",
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        label="Contact"
        title="connect with us."
        description="Tell us the problem you want to solve and we will set up a discovery call."
      />
      <Contact heading={false} />
      <Faq />
    </>
  );
}
