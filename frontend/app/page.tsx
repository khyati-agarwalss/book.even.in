export default async function Home() {
  const res = await fetch("http://localhost:8080/health", { cache: "no-store" });
  const data = await res.json();

  return (
    <main className="flex min-h-screen items-center justify-center">
      <pre className="bg-gray-100 p-8 rounded-lg text-lg">
        {JSON.stringify(data, null, 2)}
      </pre>
    </main>
  );
}