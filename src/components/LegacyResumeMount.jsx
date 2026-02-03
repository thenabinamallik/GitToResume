import { useEffect, useState } from 'react'
import Resume from './Resume'
import ResumeOrg from './ResumeOrg'

function parseUsername() {
  const q = window.location.search || ''
  if (!q) return null
  return q.replace(/^\?/, '').trim() || null
}

export default function LegacyResumeMount() {
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [user, setUser] = useState(null)
  const [repos, setRepos] = useState([])
  const [orgs, setOrgs] = useState([])

  useEffect(() => {
    const username = parseUsername()
    if (!username) {
      setError('no_username')
      setLoading(false)
      return
    }

    async function load() {
      try {
        const uRes = await fetch(`https://api.github.com/users/${username}`)
        if (!uRes.ok) throw new Error('user_not_found')
        const u = await uRes.json()

        // fetch repos and orgs in parallel
        const [rRes, oRes] = await Promise.all([
          fetch(`https://api.github.com/users/${username}/repos?per_page=100`),
          fetch(`https://api.github.com/users/${username}/orgs`),
        ])

        const r = rRes.ok ? await rRes.json() : []
        const o = oRes.ok ? await oRes.json() : []

        setUser(u)
        setRepos(Array.isArray(r) ? r : [])
        setOrgs(Array.isArray(o) ? o : [])
      } catch (err) {
        setError(err.message || 'error')
      } finally {
        setLoading(false)
      }
    }

    load()
  }, [])

  if (loading) {
    return (
      <div id="resume" className="max-w-6xl mx-auto bg-white shadow-lg rounded-lg p-6">
        <p>Loading…</p>
      </div>
    )
  }

  if (error || !user) {
    return (
      <div id="resume" className="max-w-6xl mx-auto bg-white shadow-lg rounded-lg p-6">
        <h2 className="text-xl font-semibold">Error</h2>
        <p className="text-gray-700">{error === 'no_username' ? 'No username provided.' : 'Unable to load user data.'}</p>
      </div>
    )
  }

  // derive some values similar to the legacy loader
  const sinceDate = new Date(user.created_at || '')
  const sinceYear = sinceDate.getFullYear() || ''
  const sinceMonth = sinceDate.getMonth()
  const earlyAdopter = ((sinceYear === 2008 && sinceMonth <= 5) || sinceYear <= 2007) ? 1 : 0
  const addHttp = (user.blog && user.blog.indexOf('http') < 0) ? 'http://' : ''
  const name = user.name && user.name.length ? user.name : user.login
  const website = user.blog ? addHttp + user.blog : undefined

  // compute languages from repos (count by language)
  const langMap = new Map()
  repos.forEach(r => {
    if (!r.language) return
    langMap.set(r.language, (langMap.get(r.language) || 0) + 1)
  })
  const languages = Array.from(langMap.entries())
    .sort((a, b) => b[1] - a[1])
    .map(([name, count]) => ({ name, count }))

  // popular repos: sort by watchers+forks
  const popularRepos = repos
    .slice()
    .sort((a, b) => (b.watchers_count + b.forks_count) - (a.watchers_count + a.forks_count))

  const commonProps = {
    name,
    userStatus: '',
    gravatar_id: user.gravatar_id,
    email: user.email,
    username: user.login,
    earlyAdopter,
    since: sinceYear,
    location: user.location,
    repos: user.public_repos,
    reposLabel: user.public_repos > 1 ? 'repositories' : 'repository',
    followers: user.followers,
    followersLabel: user.followers > 1 ? 'followers' : 'follower',
    website,
    resume_url: window.location.href,
    languages,
    popularRepos,
    orgs,
  }

  // compute userStatus similar to legacy
  (function setStatus() {
    const data = user
    let score =
      (data.public_repos || 0) * 2 +
      (data.public_gists || 0) * 0.25 +
      (data.followers || 0) * 0.5 +
      (data.following || 0) * 0.25

    if (commonProps.earlyAdopter) score++
    if (commonProps.location && commonProps.email && data.blog) score++

    if (score === 0) commonProps.userStatus = 'Inactive GitHub user'
    else if (score <= 5) commonProps.userStatus = 'Newbie GitHub user'
    else if (score <= 20) commonProps.userStatus = 'Regular GitHub user'
    else if (score <= 50) commonProps.userStatus = 'Advanced GitHub user'
    else if (score <= 150) commonProps.userStatus = 'Enthusiastic GitHub user'
    else commonProps.userStatus = 'Passionate GitHub user'
  })()

  return (
    <div id="resume" className="max-w-6xl mx-auto bg-white shadow-lg rounded-lg p-6">
      {user.type === 'Organization' ? (
        <ResumeOrg {...commonProps} />
      ) : (
        <Resume {...commonProps} />
      )}
    </div>
  )
}
