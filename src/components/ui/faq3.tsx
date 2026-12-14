import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface Faq3Props {
  heading?: string;
  description?: string;
  items?: FaqItem[];
  defaultOpenId?: string;
}

const faqItems: FaqItem[] = [
  {
    id: "faq-1",
    question: "Should I see a psychiatrist or a psychologist?",
    answer:
      "Seeing a psychiatrist or a psychologist depends on your concerns. If you search for a psychiatric clinic near me, you will find both psychiatrist and psychologist who will work together to deal with your concerns. The only difference is that a psychiatrist is a medical doctor who diagnoses your mental health conditions and can prescribe medication, and a psychologist can only provide therapy and testing, but cannot prescribe medication.",
  },
  {
    id: "faq-2",
    question: "What is the consultation fee?",
    answer:
      "If you need to consult with Dr Anu Yadav, it is ₹1200 for a span of 20 minutes. Do confirm the charges before you book your slot.",
  },
  {
    id: "faq-3",
    question: "Is my consultation confidential?",
    answer:
      "Yes. When you search for a best psychiatrist near me, you are greeted with ethics and confidentiality. Every record is kept securely and nothing is shared with anybody who is not remotely related to this information. It can only be shared in cases where the law requires it.",
  },
  {
    id: "faq-4",
    question: "Will I need medication?",
    answer:
      "Not in every case. It is only recommended in very moderate to severe cases where symptoms need to be controlled in an urgent manner.",
  },
  {
    id: "faq-5",
    question: "Where should I bring on the first visit?",
    answer:
      "It is necessary that you bring earlier prescriptions and reports. If you’re consulting for a child, try to bring a short summary of their symptoms, their academic records, and any written record of their concerns from the school as well.",
  },
  {
    id: "faq-6",
    question: "Can I bring my child?",
    answer:
      "Yes. It is considered essential that a child first visits for their own consultation in person for us to assess them.",
  },
  {
    id: "faq-7",
    question: "Is online consultation available?",
    answer:
      "Yes. You can choose the online consultation option in the form and our team will connect with you further for gathering all the details.",
  },
];

const Faq3 = ({
  heading = "Frequently asked questions",
  description = "Have a question before visiting our JP Nagar 4th Phase OPD? Speak directly with our clinic team or request a call back.",
  items = faqItems,
  defaultOpenId = "faq-1",
}: Faq3Props) => {
  return (
    <div className="faq3-shell">
      <div className="container faq3-container">
        <div className="faq3-header">
          <p className="go-eyebrow faq3-eyebrow">faq</p>
          <h2 id="faq-heading" className="faq3-heading">
            {heading}
          </h2>
          <p className="faq3-description">{description}</p>
        </div>

        <Accordion
          type="single"
          collapsible
          defaultValue={defaultOpenId}
          className="faq3-accordion"
        >
          {items.map((item) => (
            <AccordionItem key={item.id} value={item.id}>
              <AccordionTrigger className="transition-opacity duration-200 hover:no-underline hover:opacity-75">
                <div className="faq3-question-text">{item.question}</div>
              </AccordionTrigger>
              <AccordionContent className="faq3-answer-content">
                <div className="faq3-answer-text">{item.answer}</div>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </div>
  );
};

export function TulasiFaqSection() {
  return (
    <Faq3
      heading="Frequently asked questions"
      description="Have a question before visiting our JP Nagar 4th Phase OPD? Speak directly with our clinic team or call +91 77070 70001."
      items={faqItems}
      defaultOpenId="faq-1"
    />
  );
}

export { Faq3 };
export default Faq3;
