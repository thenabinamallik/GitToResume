export default function Home() {
  function handleSubmit(e) {
    e.preventDefault();
    const username = e.target.username.value.trim();
    if (username) {
      window.location.href =
        window.location.pathname + "?" + username;
    }
  }

  return (
    <div className="max-w-4xl mx-auto bg-white shadow-lg rounded-lg p-8">
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">
          My GitHub Resume
        </h1>
      </header>

      <main>
        <section className="mb-8">
          <p className="text-gray-700 text-lg mb-4">
            As a software startup owner I enjoy when people send resumes
            that include their GitHub account so we can see real work.
          </p>

          <p className="text-gray-700 text-lg">
            After a tweet by John Resig I imagined it would be useful
            to generate a resume directly from GitHub.
          </p>
        </section>

        <section className="mb-10">
          <form onSubmit={handleSubmit} className="flex gap-3">
            <input
              name="username"
              type="text"
              placeholder="Enter your GitHub username"
              autoFocus
              className="flex-1 border border-gray-300 rounded px-3 py-2"
            />
            <button
              type="submit"
              className="bg-black text-white px-5 py-2 rounded hover:bg-gray-800"
            >
              Generate
            </button>
          </form>
        </section>

        <section className="mb-10">
          <h2 className="text-xl font-semibold mb-4">
            See some popular users
          </h2>

          <ul className="list-disc list-inside space-y-2">
            <li>
              <a
                href="/?mxcl"
                className="text-blue-600 hover:underline"
              >
                Max Howell
              </a>
            </li>
            <li>
              <a
                href="/?defunkt"
                className="text-blue-600 hover:underline"
              >
                Chris Wanstrath
              </a>
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-semibold mb-4">
            Notes and future features
          </h2>

          <p className="text-gray-700">
            This is the first version. Future plans include showing
            popular forks and repositories based on activity.
            Feel free to fork the project and help improve it.
          </p>
        </section>
      </main>

      <footer className="mt-10 text-sm text-gray-500">
        Brought to you by David Coallier. Resume template inspired by
        Things That Are Brown.
      </footer>
    </div>
  );
}
