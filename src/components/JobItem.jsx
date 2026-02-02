export default function JobItem({
  last,
  username,
  name,
  language,
  date,
  description,
  homepage,
  watchers,
  watchersLabel,
  forks,
  forksLabel
}) {
  return (
    <div
      className={`border-b border-gray-200 pb-6 mb-6 ${
        last ? "mb-0 border-none" : ""
      }`}
    >
      <h2 className="text-2xl font-semibold text-gray-900 mb-1">
        <a
          href={`https://github.com/${username}/${name}`}
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-600 hover:underline"
        >
          {name}
        </a>
      </h2>

      <h3 className="text-gray-700 font-medium">
        {language ? `${language} - ` : ""}
        Creator and Owner
      </h3>

      <h4 className="text-sm text-gray-500 mb-3">
        {date}
      </h4>

      <p className="text-gray-700 mb-3">
        <span
          dangerouslySetInnerHTML={{ __html: description || "" }}
        />
        {homepage && (
          <>
            {" "}
            <a
              href={homepage}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:underline"
            >
              {homepage}
            </a>
          </>
        )}
      </p>

      <p className="text-gray-700">
        This repository has {watchers} {watchersLabel} and {forks}{" "}
        {forksLabel}. If you would like more information about this
        repository and my contributed code, please visit{" "}
        <a
          href={`https://github.com/${username}/${name}`}
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-600 hover:underline"
        >
          the repo
        </a>{" "}
        on GitHub.
      </p>
    </div>
  );
}
    