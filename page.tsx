interface Props {
  params: { slug: string };
}

export default function PostPage({ params }: Props) {
  const { slug } = params;

  return (
    <article className="space-y-6">
      <h1 className="text-3xl font-bold">{slug.replace(/-/g, ' ')}</h1>
      <p>This is a sample blog post about {slug.replace(/-/g, ' ')}. Content will provide evidence-based information for patients and healthcare professionals.</p>
      <p><a href="/" className="text-blue-600 hover:underline">Back to Home</a></p>
    </article>
  );
}
