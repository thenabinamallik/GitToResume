export default function ApiLimit() {
  return (
    <div className="max-w-3xl mx-auto bg-white shadow-lg rounded-lg p-8">
      <header className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900">
          Api Limit Reached
        </h1>
      </header>

      <main>
        <p className="text-gray-700 text-lg">
          The api rate limit has been exceeded for your ip address.
          Please try again later.
        </p>
      </main>
    </div>
  );
}
