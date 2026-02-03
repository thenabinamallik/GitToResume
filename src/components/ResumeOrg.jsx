export default function ResumeOrg({
  name,
  username,
  gravatar_id,
  avatar_url,
  email,
  location,
  repos,
  reposLabel,
  followers,
  followersLabel,
  since,
  earlyAdopter,
  website
}) {
  return (
    <div className="max-w-5xl mx-auto bg-white shadow-lg rounded-lg p-8">
      {/* header */}
      <header className="flex justify-between items-start mb-10">
        <div>
          <h1 className="text-4xl font-bold text-gray-900">
            {name}
          </h1>
          <h2 className="text-xl text-gray-700">
            Github organization
          </h2>
        </div>

        <div className="text-right">
          {gravatar_id && avatar_url && (
            <img
              src={avatar_url}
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
          Github Profile
        </h2>

        <p className="text-gray-700 mb-3">
          We are a group of developers{" "}
          {location && <>based in {location} </>}
          {repos && (
            <>
              with{" "}
              <a
                href={`https://github.com/${username}?tab=repositories`}
                className="text-blue-600 hover:underline"
              >
                {repos} public {reposLabel}
              </a>{" "}
            </>
          )}
          {followers && (
            <>
              and{" "}
              <a
                href={`https://github.com/${username}/followers`}
                className="text-blue-600 hover:underline"
              >
                {followers} {followersLabel}
              </a>
            </>
          )}
          . We created this GitHub group in {since}
          {earlyAdopter ? ", therefore we are early adopters" : ""}
          {website && (
            <>
              , and you can find more information at{" "}
              <a
                href={website}
                className="text-blue-600 hover:underline"
              >
                {website}
              </a>
            </>
          )}
          .
        </p>
      </section>

      {/* languages */}
      <section className="mb-10" id="mylanguages">
        <h2 className="text-2xl font-semibold mb-3">
          Languages
        </h2>
        <div id="content-languages" className="flex flex-wrap gap-2">
          <span className="text-gray-500">No language data</span>
        </div>
      </section>

      {/* repositories */}
      <section className="mb-10">
        <h2 className="text-2xl font-semibold mb-3">
          Our Popular Repositories
        </h2>
        <div id="jobs" className="space-y-4">
          <span className="text-gray-500">No repositories available</span>
        </div>
      </section>

      {/* about */}
      <section className="mb-10">
        <h2 className="text-2xl font-semibold mb-3">
          About This Resume
        </h2>
        <p className="text-gray-700">
          This resume is generated automatically using information
          from GitHub. Repositories are ordered by popularity based on
          watchers and forks. Visit{" "}
          <a
            href={`https://github.com/${username}`}
            className="text-blue-600 hover:underline"
          >
            our GitHub group page
          </a>{" "}
          for more information about our work.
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
