export default function OrgItem({
  last,
  name,
  now
}) {
  return (
    <div
      className={`border-b border-gray-200 pb-6 mb-6 ${
        last ? "mb-0 border-none" : ""
      }`}
    >
      <h2 className="text-2xl font-semibold text-gray-900 mb-1">
        {name}
      </h2>

      <h3 className="text-gray-700 font-medium">
        Member
      </h3>

      <h4 className="text-sm text-gray-500 mb-3">
        {now}
      </h4>

      <p className="text-gray-700">
        If you would like more information about this organization,
        please visit{" "}
        <a
          href={`https://github.com/${name}`}
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-600 hover:underline"
        >
          the organization page
        </a>{" "}
        on GitHub.
      </p>
    </div>
  );
}
