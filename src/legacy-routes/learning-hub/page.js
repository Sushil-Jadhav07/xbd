export const metadata = {
  title: 'REWIRE X Learning Hub',
  description:
    'REWIRE X turns Exponential by Design into capability: a six-module journey for leaders and a programme for leadership teams.',
  alternates: {
    canonical: 'https://www.xbd.co.in/learning-hub',
  },
};

export default function LearningHubPage() {
  return (
    <main className="learning-hub-reference" aria-label="REWIRE X Learning Hub">
      <iframe
        src="/learning-hub-reference/index.html"
        title="REWIRE X Learning Hub"
        className="learning-hub-reference__frame"
      />
    </main>
  );
}
