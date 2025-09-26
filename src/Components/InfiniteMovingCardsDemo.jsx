import React from "react";
import { InfiniteMovingCards } from "./Movingcards"; // adjust path

export function InfiniteMovingCardsDemo() {
  return (
    <div
      className="h-[40rem] rounded-md flex flex-col antialiased 
                 bg-gradient-to-t from-[#f8f3ec] to-[#e0c8ac]
                 
                 items-center justify-center relative overflow-hidden"
    >
      <InfiniteMovingCards
        items={testimonials}
        direction="right"
        speed="slow"
      />
    </div>
  );
}


const testimonials = [
  {
    name: "Charles Dickens",
    quote:
      "Dedicated to protecting the legal rights of individuals in criminal matters. We provide expert representation in bail applications (regular and anticipatory), criminal trials, quashing of FIRs, and appellate criminal litigation before various courts and high courts. Our team ensures diligent, result-oriented criminal defense.",
    title: "A Tale of Two Cities",
  },
  {
    quote:
      "Aggressive representation in civil, commercial, and property disputes before various courts, tribunals, and quasi-judicial authorities. We also excel in mediation and negotiation, striving for efficient and favorable settlements in complex matters.",
    name: "Litigation and Dispute Resolution",
    title: "Hamlet",
  },
  {
    quote: "Expert guidance on property transactions, documentation, title verification, and dispute resolution. We ensure secure, legally compliant, and hassle-free real estate dealings for individuals, developers, and corporate clients.",
    name: "Property and Real Estate Laws",
    title: "A Dream Within a Dream",
  },
  {
    quote:
      "Skilled negotiators and arbitrators dedicated to achieving efficient, out-of-court resolutions. We employ ADR mechanisms such as arbitration, mediation, and conciliation to avoid prolonged and costly litigation.",
    name: "Arbitration and Alternate Dispute Resolution (ADR)",
    title: "Pride and Prejudice",
  },
  {
    quote:
      "End-to-end services for companies, covering mergers, acquisitions, corporate restructuring, contract drafting and negotiation, legal due diligence, and risk management. We ensure legal security and compliance at every stage of your business operations.",
    name: "Corporate & Commercial Laws",
    title: "Moby-Dick",
  },
  {
    quote:
      "Strategic counsel on loan structuring, regulatory compliance, and financial litigation to ensure secure and compliant transactions.We also offer robust representation before the Debt Recovery Tribunal (DRT), assisting banks, financial institutions, and borrowers in recovery proceedings and settlement negotiations.",
    name : "Banking & & Debt Recovery",
  },
];

export default InfiniteMovingCardsDemo;
