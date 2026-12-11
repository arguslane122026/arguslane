import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import Contact from "@/components/Contact";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Talk to us at Argus Lane to scope your AI work and get a proposal.",
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        title="Let's map your AI journey."
        description="Tell us where you are on your AI journey and we will arrange a discovery call."
      />

      <Contact heading={false} />

    </>
  );
}
