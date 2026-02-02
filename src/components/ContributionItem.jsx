export default function ContributionItem({
  repoUrl,
  repoName,
  username,
  commitsUrl,
  count
}) {
  return (
    <div className="border-b border-gray-200 pb-4 mb-6">
      <h2 className="text-xl font-semibold text-gray-900 mb-2">
        <a
          href={repoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="hover:underline text-blue-600"
        >
          {repoName}
        </a>
      </h2>

      <p className="text-gray-700">
        {username} has contributed to{" "}
        <a
          href={repoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-600 hover:underline"
        >
          {repoName}
        </a>{" "}
        with{" "}
        <a
          href={commitsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-600 hover:underline font-medium"
        >
          {count} commits
        </a>
      </p>
    </div>
  );
}
