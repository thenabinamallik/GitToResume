export default function Resume({
  name,
  userStatus,
  gravatar_id,
  email,
  username,
  earlyAdopter,
  since,
  location,
  repos,
  reposLabel,
  followers,
  followersLabel,
  website,
  resume_url,
  languages = [],
  popularRepos = []
}) {
  function handlePrint(e) {
    e.preventDefault();
    window.print();
  }

  return (
    <div className="max-w-5xl mx-auto bg-white shadow-lg rounded-lg p-8">
      {/* actions */}
      <div className="flex gap-4 mb-8">
        <a
          href="#"
          onClick={handlePrint}
          className="text-blue-600 hover:underline"
        >
          Print
        </a>
        <a
          href={`mailto:?subject=Resume for ${name}&body=Link to resume: ${resume_url}`}
          className="text-blue-600 hover:underline"
        >
          Email
        </a>
      </div>

      {/* header */}
      <header className="flex justify-between items-start mb-10">
        <div>
          <h1 className="text-4xl font-bold text-gray-900">
            {name}
          </h1>
          <h2 className="text-xl text-gray-700">
            {userStatus}
          </h2>
        </div>

        <div className="text-right">
          {gravatar_id && (
            <img
              src={`https://secure.gravatar.com/avatar/${gravatar_id}?s=140`}
              alt="avatar"
              className="w-24 h-24 rounded-full mb-2"
            />
          )}
          {email && (
            <a
              href={`mailto:${email}`}
              className="block text-blue-600 hover:underline"
            >
              {email}
            </a>
          )}
        </div>
      </header>

      {/* profile */}
      <section className="mb-10">
        <h2 className="text-2xl font-semibold mb-3">
          GitHub Profile
        </h2>

        <p className="text-gray-700">
          On GitHub{" "}
          {earlyAdopter ? "as an early adopter " : ""}
          since {since}, {name} is a developer{" "}
          {location && (
            <>based in <span className="font-medium">{location}</span> </>
          )}
          {repos ? (
            <>
              with{" "}
              <a
                href={`https://github.com/${username}?tab=repositories`}
                className="text-blue-600 hover:underline"
              >
                {repos} public {reposLabel}
              </a>
            </>
          ) : (
            <>without any public repository for now</>
          )}
          {followers && (
            <>
              {" "}and{" "}
              <a
                href={`https://github.com/${username}/followers`}
                className="text-blue-600 hover:underline"
              >
                {followers} {followersLabel}
              </a>
            </>
          )}
          .
        </p>
      </section>

      {/* website */}
      {website && (
        <section className="mb-10">
          <h2 className="text-2xl font-semibold mb-2">
            Website
          </h2>
          <a
            href={website}
            className="text-blue-600 hover:underline"
          >
            {website}
          </a>
        </section>
      )}

      {/* languages */}
      <section className="mb-10">
        <h2 className="text-2xl font-semibold mb-3">
          Languages
        </h2>
        <div id="content-languages" className="flex flex-wrap gap-2">
          {languages.length === 0 && <span className="text-gray-500">No language data</span>}
          {languages.map((lang) => (
            <span key={lang.name} className="px-2 py-1 bg-gray-100 rounded text-sm">
              {lang.name} ({lang.count})
            </span>
          ))}
        </div>
      </section>

      {/* repositories */}
      <section className="mb-10">
        <h2 className="text-2xl font-semibold mb-3">
          Popular Repositories
        </h2>
        <div id="jobs" className="space-y-4">
          {popularRepos.length === 0 && <span className="text-gray-500">No repositories available</span>}
          {popularRepos.slice(0, 6).map((repo) => (
            <div key={repo.id} className="border p-3 rounded">
              <a href={repo.html_url} className="text-blue-600 hover:underline font-medium">{repo.name}</a>
              {repo.description && <p className="text-gray-700">{repo.description}</p>}
              <div className="text-sm text-gray-500">★ {repo.watchers_count} · Forks: {repo.forks_count}</div>
            </div>
          ))}
        </div>
      </section>

      {/* contributions */}
      <section className="mb-10">
        <h2 className="text-2xl font-semibold mb-3">
          Contributions
        </h2>
        <div id="contrib-jobs">
          <span>Loading information...</span>
        </div>
      </section>

      {/* organizations */}
      <section className="mb-10">
        <h2 className="text-2xl font-semibold mb-3">
          Organizations
        </h2>
        <div id="orgs">
          <span>Loading information...</span>
        </div>
      </section>

      {/* about */}
      <section className="mb-10">
        <h2 className="text-2xl font-semibold mb-3">
          About This Resume
        </h2>
        <p className="text-gray-700">
          This resume is generated automatically using public
          information from the developer GitHub account.
          Repositories are ordered by popularity based on watchers
          and forks. Visit{" "}
          <a
            href={`https://github.com/${username}`}
            className="text-blue-600 hover:underline"
          >
            {name} GitHub page
          </a>{" "}
          for a complete work history.
        </p>
      </section>

      {/* footer */}
      <footer className="text-sm text-gray-500 border-t pt-4">
        {name}
        {email && (
          <>
            {" "} -{" "}
            <a
              href={`mailto:${email}`}
              className="text-blue-600 hover:underline"
            >
              {email}
            </a>
          </>
        )}
        {website && (
          <>
            {" "} -{" "}
            <a
              href={website}
              className="text-blue-600 hover:underline"
            >
              {website}
            </a>
          </>
        )}
        {" "} -{" "}
        <a
          href={`https://github.com/${username}`}
          className="text-blue-600 hover:underline"
        >
          https://github.com/{username}
        </a>
      </footer>
    </div>
  );
}
