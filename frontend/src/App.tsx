import './App.css'
import { useState, useEffect } from 'react'

function Header() {
  return <h1>March Madness Line Up</h1>
}

function TeamCard({School, Mascot, City, State}: {School: string, Mascot: string, City: string, State: string}) {
  return (
    <div className="team-card">
      <h2>{School}</h2>
      <p>Mascot: {Mascot}</p>
      <p>Location: {City}, {State}</p>
    </div>
  )
}

function TeamList() {
  const [teams, setTeams] = useState<any[]>([])

  useEffect(() => {
    import('./CollegeBasketballTeams.json').then(data => {
      setTeams(data.default.teams) 
    })
  }, [])

  return (
    <div className="team-list">
      {teams.map((team, index) => (
        <TeamCard
          key={index}
          School={team.school}
          Mascot={team.name}
          City={team.city}
          State={team.state}
        />
      ))}
    </div>
  )
}

function App() {
  return (
    <>
      <Header />
      <TeamList />
    </>
  )
}

export default App
