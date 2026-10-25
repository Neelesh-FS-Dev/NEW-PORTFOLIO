import { useState } from 'react';

// Draft answers. Check the wording before publishing.
const FAQ_ITEMS = [
  {
    question: '1. How do you ensure your work aligns with our business goals and target audience?',
    answer: 'I start by learning your goals and who you are designing for. Each stage is then checked against them through research, sketches and feedback, so the final design serves both your business and your users.',
  },
  {
    question: '2. Do you handle both design and development —or just one?',
    answer: 'Both. I design the interface in Figma and build it in code, so the design you approve is the one that ships. You can also hire me for design only.',
  },
  {
    question: '3. Can you work within my brand guidelines or existing system?',
    answer: 'Yes. I can follow your brand guidelines, design system or component library. If something in the brief conflicts with them, I will raise it before I build.',
  },
  {
    question: '4. What does your design and development process look like?',
    answer: 'Discovery, wireframes, visual design, prototype review, development and launch. You review and approve at each stage before the next one starts.',
  },
];

// One answer open at a time. Clicking the question or its plus/minus icon toggles that item.
export function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div className="faq-wrapper">
      <div className="faq-grid-wrap">
        {FAQ_ITEMS.map((item, index) => {
          const open = openIndex === index;
          const toggle = () => setOpenIndex(open ? null : index);
          return (
            <div key={item.question} className={`single-faq-wrapper${open ? ' is-open' : ''}`}>
              <button type="button" className="faq-questions-wrap" aria-expanded={open} onClick={toggle}>
                <div className="faq-contents-wrap">
                  <div className="faq-question-wrap">
                    <div className="faq-question">
                      {item.question}
                    </div>
                  </div>
                </div>
              </button>
              <div className="faq-answer-wrapper">
                <div className="faq-answer-wrap">
                  <p className="faq-answer">
                    {item.answer}
                  </p>
                </div>
              </div>
              <div className="faq-icon-wrapper">
                <div className="faq-icon-wrap" onClick={toggle} role="presentation">
                  <img loading="lazy" alt="" src="/assets/69d2ba765bc5260805dba489_Faq-Plus.svg" className="faq-plus" />
                  <img loading="lazy" alt="" src="/assets/69d2ba76340b652e1d52aa56_Faq-Minus.svg" className="faq-minus" />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
