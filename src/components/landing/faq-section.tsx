import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

const faqs = [
  {
    question: 'How does the dynamic QR code work?',
    answer:
      'A new, unique QR code is generated at a set interval (e.g., every 60 seconds). Once a new code is generated, the old one expires, preventing students from sharing codes with classmates who are not present.',
  },
  {
    question: 'Is Zippin suitable for large classes?',
    answer:
      'Absolutely! Zippin is designed to scale and can handle attendance for both small seminars and large lecture halls with hundreds of students, making the process seamless regardless of class size.',
  },
  {
    question: 'What kind of reports can I generate?',
    answer:
      "Teachers can generate various reports, including daily attendance sheets, individual student attendance history, and overall class attendance statistics. These can be easily exported for record-keeping.",
  },
  {
    question: 'Is my data secure?',
    answer:
      "Yes, we prioritize data security. All data is encrypted, and we follow industry best practices to ensure that your and your students' information is always protected.",
  },
];

export function FaqSection() {
  return (
    <section id="faq" className="py-16 sm:py-24 bg-secondary/50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold tracking-tight">
            Frequently Asked Questions
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Have questions? We've got answers.
          </p>
        </div>
        <div className="mt-12 max-w-3xl mx-auto">
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem value={`item-${index}`} key={index}>
                <AccordionTrigger className="text-lg text-left hover:no-underline">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-base text-muted-foreground">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
