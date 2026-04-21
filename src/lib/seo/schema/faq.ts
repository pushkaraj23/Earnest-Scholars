export type FaqQuestionAnswer = { question: string; answer: string };

export function faqMainEntity(questions: readonly FaqQuestionAnswer[]) {
  return questions.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: { "@type": "Answer", text: item.answer },
  }));
}

export function faqPageNode(mainEntity: ReturnType<typeof faqMainEntity>) {
  return {
    "@type": "FAQPage",
    mainEntity,
  };
}
