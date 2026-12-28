import { useEffect, useRef, useState } from 'react'
import { Github, Code2, Flame,  Calendar } from 'lucide-react'

interface ContributionDay {
  contributionCount: number
  date: string
}

type ContributionWeek = { contributionDays: ContributionDay[] }

interface GitHubStats {
  totalContributions: number
  publicRepos: number
  followers: number
}

const DeveloperSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null)
  const [isVisible, setIsVisible] = useState(false)
  const [githubStats, setGithubStats] = useState<GitHubStats | null>(null)
  const [isLoadingGithub, setIsLoadingGithub] = useState(true)
  const [weeks, setWeeks] = useState<ContributionWeek[]>([])

  const githubUsername = 'Javeria-Batool-77'
  
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const fetchGitHubStats = async () => {
      try {
        setIsLoadingGithub(true)
        
        // Fetch user data from GitHub API
        const userResponse = await fetch(`https://api.github.com/users/${githubUsername}`)
        const userData = await userResponse.json()
        
        // Fetch the contribution calendar from our API route (GitHub GraphQL)
        const contributionResponse = await fetch(
          `/api/contribution?username=${githubUsername}`
        )

        let totalContributions = 0
        if (contributionResponse.ok) {
          const contributionData = await contributionResponse.json()
          totalContributions = contributionData.data?.totalContributions || 0
          setWeeks(contributionData.data?.weeks || [])
        }

        setGithubStats({
          totalContributions,
          publicRepos: userData.public_repos || 0,
          followers: userData.followers || 0,
        })
      } catch (error) {
        console.error('Error fetching GitHub stats:', error)
        // Set default values on error
        setGithubStats({
          totalContributions: 0,
          publicRepos: 0,
          followers: 0,
        })
      } finally {
        setIsLoadingGithub(false)
      }
    }

    fetchGitHubStats()
  }, [githubUsername])

  return (
    <section
      ref={sectionRef}
      id="developer"
      className="relative bg-background py-24 overflow-hidden"
    >
      {/* Background effects */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/3 top-0 h-[500px] w-[500px] rounded-full bg-primary/5 blur-[150px]" />
        <div className="absolute right-1/4 bottom-0 h-[400px] w-[400px] rounded-full bg-amber-500/5 blur-[120px]" />
      </div>

      <div className="container relative z-10 mx-auto max-w-6xl px-4">
        {/* Section Header */}
        <div
          className={`mb-16 text-center transition-all duration-700 ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
          }`}
        >
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-2 text-sm font-medium text-primary">
            <Code2 className="h-4 w-4" />
            Developer Stats
          </div>
          <h2 className="mb-4 text-4xl font-bold tracking-tight text-foreground md:text-5xl">
            Code is My <span className="text-gradient">Language</span>
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
            Consistency, problem-solving, and continuous improvement define my coding journey.
          </p>
        </div>

        {/* Main Content Grid */}
        <div className="mx-auto grid max-w-2xl gap-8">
          {/* GitHub Section */}
          <div
            className={`transition-all duration-700 delay-150 ${
              isVisible ? 'translate-x-0 opacity-100' : '-translate-x-10 opacity-0'
            }`}
          >
            <div className="group h-full rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm transition-all hover:border-white/20 flex flex-col">
              <div className="mb-6 flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-gray-700 to-gray-900">
                  <Github className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-foreground">GitHub Activity</h3>
                  <a 
                    href={`https://github.com/${githubUsername}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-muted-foreground hover:text-accent transition-colors"
                  >
                    @{githubUsername}
                  </a>
                </div>
              </div>

              {/* GitHub Contribution Graph */}
              <div className="rounded-2xl border border-white/10 bg-background/50 p-4 overflow-x-auto flex-grow">
                {weeks.length === 0 ? (
                  <div className="flex h-24 items-center justify-center text-sm text-muted-foreground">
                    {isLoadingGithub ? 'Loading activity...' : 'Activity unavailable right now'}
                  </div>
                ) : (
                  <div className="flex min-w-max gap-[3px]">
                    {weeks.map((week, wi) => (
                      <div key={wi} className="flex flex-col gap-[3px]">
                        {week.contributionDays.map((day) => {
                          const c = day.contributionCount
                          const shade =
                            c === 0
                              ? 'bg-white/[0.06]'
                              : c <= 2
                              ? 'bg-pink-500/30'
                              : c <= 5
                              ? 'bg-pink-500/55'
                              : c <= 9
                              ? 'bg-pink-500/80'
                              : 'bg-pink-500'
                          return (
                            <div
                              key={day.date}
                              title={`${c} contribution${c === 1 ? '' : 's'} on ${day.date}`}
                              className={`h-[11px] w-[11px] rounded-[2px] ${shade}`}
                            />
                          )
                        })}
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* GitHub Stats */}
              <div className="mt-6 grid grid-cols-2 gap-4">
                <div className="rounded-xl border border-white/10 bg-white/5 p-4 text-center">
                  <Flame className="mx-auto mb-2 h-5 w-5 text-orange-400" />
                  <p className="text-xl font-bold text-foreground">
                    {isLoadingGithub ? (
                      <span className="animate-pulse">...</span>
                    ) : (
                      `${githubStats?.totalContributions || 0}+`
                    )}
                  </p>
                  <p className="text-xs text-muted-foreground">Contributions</p>
                </div>
                <div className="rounded-xl border border-white/10 bg-white/5 p-4 text-center">
                  <Calendar className="mx-auto mb-2 h-5 w-5 text-primary" />
                  <p className="text-xl font-bold text-foreground">
                    {isLoadingGithub ? (
                      <span className="animate-pulse">...</span>
                    ) : (
                      `${githubStats?.publicRepos || 0}+`
                    )}
                  </p>
                  <p className="text-xs text-muted-foreground">Repositories</p>
                </div>
              </div>

              {/* View Profile Button */}
              <a
                href={`https://github.com/${githubUsername}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/5 py-3 text-sm font-medium text-foreground transition-all hover:border-accent/50 hover:bg-accent/10 hover:text-accent"
              >
                <Github className="h-4 w-4" />
                View GitHub Profile
              </a>
            </div>
          </div>
        </div>

        {/* Coding Philosophy Quote */}
        <div
          className={`mt-12 transition-all duration-700 delay-500 ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
          }`}
        >
          <div className="rounded-3xl border border-white/10 bg-gradient-to-r from-accent/5 via-transparent to-primary/5 p-8 text-center backdrop-blur-sm">
            <p className="text-xl font-medium text-foreground italic">
              &quot;The only way to learn a new programming language is by writing programs in it.&quot;
            </p>
            <p className="mt-3 text-muted-foreground">— Dennis Ritchie</p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default DeveloperSection
