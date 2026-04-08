import { Section } from '@/components/Section';

const featureRows = [
  ['Past Papers Library', 'Browse by course, year, and specialty with quick filters.'],
  ['Practice Mode', 'Timed practice sessions with instant scoring and explanations.'],
  ['Detailed Explanations', 'Understand not just the answer, but why it is correct.'],
  ['Analytics Dashboard', 'Track weak areas, progress trends, and consistency.'],
  ['Offline Mode', 'Download papers and study without internet.'],
  ['Bookmarks', 'Save hard questions and review them later.'],
  ['Multi-Language', 'Switch between English and French in settings.'],
  ['Support Chat', 'Get direct help from the HEQA team.'],
  ['Leaderboard', 'Compete with peers nationwide.'],
  ['Notifications', 'Get reminders for new papers and study goals.']
];

export default function FeaturesPage() {
  return (
    <main>
      <Section title="Features" subtitle="A complete exam-prep toolkit built for Cameroon students.">
        <div className="card-grid">
          {featureRows.map(([title, desc]) => (
            <article className="card" key={title}>
              <h3>{title}</h3>
              <p>{desc}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section title="Screenshot checklist" light>
        <ul>
          <li>HomeScreen (iPhone + Android)</li>
          <li>PracticeSessionScreen</li>
          <li>PapersListScreen</li>
          <li>AnalyticsScreen</li>
          <li>QuestionDetailScreen</li>
          <li>SupportChatScreen</li>
          <li>SubscriptionScreen</li>
          <li>LeaderboardScreen</li>
        </ul>
      </Section>
    </main>
  );
}
