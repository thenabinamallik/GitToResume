import LegacyResumeMount from "./components/LegacyResumeMount";
import Home from "./components/Home";

export default function App() {
  const hasQuery = window.location.search.length > 1;

  return (
    <div className="min-h-screen bg-gray-100">
      {!hasQuery && (
        <main className="p-4">
          <Home />
        </main>
      )}

      {hasQuery && (
        <main className="p-4">
          <LegacyResumeMount />
        </main>
      )}
    </div>
  );
}
