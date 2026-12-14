import { useEffect } from "react";
import { Link } from "react-router-dom";
import { storeConfig } from "../config/store";
import WhatsAppButton from "../components/WhatsAppButton";

const POLICY_SECTIONS = [
  {
    number: "01",
    title: "Order Processing Time",
    content:
      "[Editable Placeholder: Specify how long ready-to-ship items take to pack (e.g., 1–2 business days) and how many days made-to-order crochet pieces require before dispatch.]",
  },
  {
    number: "02",
    title: "Delivery Areas",
    content:
      "[Editable Placeholder: List the cities, areas, and nationwide courier zones you deliver to across Bangladesh.]",
  },
  {
    number: "03",
    title: "Estimated Delivery Time",
    content:
      "[Editable Placeholder: Add your estimated courier transit timelines (for example, Inside City: X–Y business days; Outside City: X–Y business days).]",
  },
  {
    number: "04",
    title: "Delivery Charges",
    content:
      "[Editable Placeholder: Enter your exact inside-city and outside-city delivery charges in BDT, or note that charges are confirmed via WhatsApp before dispatch. You can also configure fixed charges in src/config/store.js.]",
  },
  {
    number: "05",
    title: "Order Confirmation",
    content:
      "Submitting checkout on this website opens WhatsApp with your complete order summary. Orders are confirmed manually once we verify stock availability, delivery address, and your chosen payment method (Cash on Delivery, bKash, Nagad, or Rocket) on WhatsApp.",
  },
  {
    number: "06",
    title: "Delivery Delays",
    content:
      "[Editable Placeholder: Explain how weather, public holidays, or courier delays may affect delivery dates and how you keep customers informed via WhatsApp.]",
  },
  {
    number: "07",
    title: "Customer Support",
    content:
      "[Editable Placeholder: Share your support hours and exchange/inspection guidelines on delivery. Customers can reach us anytime through WhatsApp or our Contact page.]",
  },
];

export default function DeliveryPolicy() {
  useEffect(() => {
    document.title = `Delivery Policy — ${storeConfig.brandName}`;
  }, []);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10 sm:py-16">
      <div className="pb-6 border-b border-[#352D28]/10">
        <p className="text-xs uppercase tracking-[0.14em] text-[#81766C]">
          Shipping &amp; Orders
        </p>
        <h1 className="font-serif text-3xl sm:text-4xl text-[#352D28] mt-1">
          Delivery Policy
        </h1>
        <p className="text-sm text-[#81766C] mt-2">
          Notice for store owner: Sections marked with{" "}
          <span className="font-medium text-[#352D28]">[Editable Placeholder]</span>{" "}
          in <code className="font-mono">src/pages/DeliveryPolicy.jsx</code> should be updated with your actual courier rules before launch.
        </p>
      </div>

      <div className="mt-8 space-y-5">
        {POLICY_SECTIONS.map((section) => (
          <section
            key={section.number}
            className="p-6 rounded-2xl bg-[#FAF8F4] border border-[#352D28]/10"
          >
            <h2 className="font-serif text-xl text-[#352D28]">
              {section.number}. {section.title}
            </h2>
            <p className="text-sm sm:text-base text-[#81766C] leading-relaxed mt-2.5">
              {section.content}
            </p>
          </section>
        ))}
      </div>

      <div className="mt-10 p-6 sm:p-8 rounded-2xl bg-[#F0EAE0] border border-[#352D28]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-serif text-xl text-[#352D28]">
            Questions about delivery?
          </h2>
          <p className="text-sm text-[#81766C] mt-1">
            Message us directly on WhatsApp or visit our Contact page.
          </p>
        </div>
        <div className="flex flex-wrap gap-3 shrink-0">
          <WhatsAppButton label="Ask on WhatsApp" />
          <Link
            to="/contact"
            className="min-h-[44px] px-5 py-2.5 rounded-lg border border-[#352D28]/20 bg-[#FAF8F4] text-[#352D28] text-sm font-medium hover:bg-[#FAF8F4]/70 transition-colors inline-flex items-center justify-center"
          >
            Contact Page
          </Link>
        </div>
      </div>
    </div>
  );
}
