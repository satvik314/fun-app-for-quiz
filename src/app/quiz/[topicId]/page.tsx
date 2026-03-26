import { notFound } from "next/navigation";
import { topics } from "@/data/quizzes";
import QuizClient from "./QuizClient";

export function generateStaticParams() {
  return topics.map((topic) => ({ topicId: topic.id }));
}

export function generateMetadata({
  params,
}: {
  params: Promise<{ topicId: string }>;
}) {
  // We need to handle this synchronously for static generation
  return params.then(({ topicId }) => {
    const topic = topics.find((t) => t.id === topicId);
    return {
      title: topic
        ? `${topic.name} Quiz - QuizSpark`
        : "Quiz Not Found - QuizSpark",
      description: topic?.description,
    };
  });
}

export default async function QuizPage({
  params,
}: {
  params: Promise<{ topicId: string }>;
}) {
  const { topicId } = await params;
  const topic = topics.find((t) => t.id === topicId);

  if (!topic) {
    notFound();
  }

  return <QuizClient topic={topic} />;
}
