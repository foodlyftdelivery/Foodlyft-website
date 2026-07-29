import React from "react";
import { motion } from "framer-motion";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "./ui/accordion";

const faqs = [
  {
    q: "When is FoodLyft launching?",
    a: "We&rsquo;re targeting a launch in the coming weeks — you can watch the exact date tick down in the countdown section above. Sign up for launch alerts and you&rsquo;ll be the first to know the moment we go live.",
  },
  {
    q: "Which areas will be covered?",
    a: "FoodLyft is starting in Samundri and expanding neighbourhood by neighbourhood across the city. Coverage will grow to nearby areas after launch — request your area during signup so we prioritise it.",
  },
  {
    q: "How can restaurants join?",
    a: "Tap ‘Become a Partner’ in the Partner Restaurants section. Share your restaurant name, contact and menu — our onboarding team reaches out within 24 hours to get you live before launch day.",
  },
  {
    q: "How can riders apply?",
    a: "Head to the ‘Become a FoodLyft Rider’ section and tap ‘Apply as Rider’. Bring your bike, CNIC and a smartphone. We onboard riders in batches ahead of launch — apply early to lock a slot.",
  },
  {
    q: "Will Cash on Delivery be available?",
    a: "Yes. FoodLyft will support Cash on Delivery along with debit/credit cards and mobile wallets (JazzCash, Easypaisa). Pay however feels most comfortable.",
  },
  {
    q: "How much will delivery cost?",
    a: "Delivery fees are being kept intentionally low for our launch. Launch-week users will also unlock exclusive first-order discounts — one more reason to sign up early.",
  },
];

export const FAQ = () => {
  return (
    <section id="faq" className="relative py-28 md:py-36 bg-[#F8FAFC]" data-testid="faq-section">
      <div className="max-w-4xl mx-auto px-6 md:px-10">
        <div className="text-center mb-14">
          <span className="text-xs font-bold uppercase tracking-[0.3em] text-[#1557D6]">— Chapter 08</span>
          <h2 className="mt-4 font-display font-extrabold text-4xl md:text-6xl tracking-tight text-[#111827] leading-[0.95]">
            Launch questions,
            <br />
            <span className="italic font-medium text-[#1557D6]">answered.</span>
          </h2>
          <p className="mt-6 text-lg text-[#6B7280]">
            Everything Samundri is asking about the FoodLyft launch.
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="rounded-3xl bg-white border border-[#E5E7EB] shadow-[0_10px_40px_rgba(0,0,0,0.04)] px-4 md:px-8"
        >
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((f, i) => (
              <AccordionItem key={i} value={`item-${i}`} className="border-b border-[#E5E7EB] last:border-none">
                <AccordionTrigger
                  data-testid={`faq-trigger-${i}`}
                  className="text-left font-display font-bold text-lg md:text-xl py-6 hover:no-underline text-[#111827] hover:text-[#1557D6]"
                >
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="text-[#6B7280] text-base leading-relaxed pb-6">
                  <span dangerouslySetInnerHTML={{ __html: f.a }} />
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
};
