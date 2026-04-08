export type BlogPost = {
  slug: string;
  title: string;
  description: string;
  keywords: string[];
  sections: { heading: string; body: string }[];
};

export const blogPosts: BlogPost[] = [
  {
    slug: 'hnd-past-questions-cameroon',
    title: 'HND Past Questions and Answers for All Departments — Free Download',
    description: 'Where to get HND past questions in Cameroon and how to use them effectively with HEQA.',
    keywords: ['hnd past questions', 'hnd past papers cameroon'],
    sections: [
      { heading: 'Why past questions matter', body: 'Past questions expose exam patterns, common distractors, and repeated themes across years.' },
      { heading: 'How HEQA organizes HND prep', body: 'HEQA groups questions by department, year, and topic so you can revise methodically.' },
      { heading: 'Study strategy', body: 'Use timed practice, review weak topics, and repeat hard questions weekly.' }
    ]
  },
  {
    slug: 'gce-advanced-level-past-papers',
    title: 'GCE Advanced Level Past Papers Cameroon — Complete Collection',
    description: 'A practical A-Level past paper strategy for high performance.',
    keywords: ['gce advanced level past papers', 'gce a level cameroon'],
    sections: [
      { heading: 'Build a revision map', body: 'Start from your syllabus and map each topic to relevant past papers.' },
      { heading: 'Practice under exam conditions', body: 'Set a timer and attempt full papers before checking solutions.' },
      { heading: 'Use analytics', body: 'Track score trends to identify subjects needing extra focus.' }
    ]
  },
  {
    slug: 'gce-ordinary-level-past-questions',
    title: 'GCE Ordinary Level Past Questions — All Subjects Free',
    description: 'How O-Level students can use question banks to increase pass rates.',
    keywords: ['gce o level past questions cameroon', 'ordinary level past papers'],
    sections: [
      { heading: 'Start early with core subjects', body: 'Prioritize Mathematics, English, and major science subjects early in the term.' },
      { heading: 'Weekly repetition', body: 'Revisit previously missed questions to lock in understanding.' },
      { heading: 'Final month plan', body: 'Switch from topic drills to full-paper simulations and correction.' }
    ]
  },
  {
    slug: 'best-exam-prep-apps-cameroon-2026',
    title: 'Best Exam Preparation Apps for Cameroon Students in 2026',
    description: 'A comparison framework for selecting exam prep apps that actually improve outcomes.',
    keywords: ['exam prep app cameroon', 'best study app'],
    sections: [
      { heading: 'What to evaluate', body: 'Check content depth, offline access, explanation quality, analytics, and local relevance.' },
      { heading: 'Why local context matters', body: 'Apps tailored to Cameroon exams are more effective than generic global libraries.' },
      { heading: 'Decision checklist', body: 'Pick tools that support your exact exam board and payment realities.' }
    ]
  },
  {
    slug: 'how-to-study-effectively-for-exams',
    title: 'How to Study Past Questions Effectively — Proven Methods',
    description: 'A repeatable exam preparation method based on active recall and spaced repetition.',
    keywords: ['how to study past questions', 'exam study tips'],
    sections: [
      { heading: 'Active recall first', body: 'Attempt questions before reading notes so your brain practices retrieval.' },
      { heading: 'Spaced repetition', body: 'Review difficult questions on day 1, 3, 7, and 14.' },
      { heading: 'Error logs', body: 'Track repeated mistakes and write a one-line fix for each one.' }
    ]
  }
];

export function getPostBySlug(slug: string) {
  return blogPosts.find((post) => post.slug === slug);
}
