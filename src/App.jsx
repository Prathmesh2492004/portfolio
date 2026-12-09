import { useState } from 'react'
import Nav from './components/Nav'
import Hero from './components/Hero'
import Featured from './components/Featured'
import Projects from './components/Projects'
import Experience from './components/Experience'
import Skills from './components/Skills'
import Contact from './components/Contact'
import { roles } from './data'
import { LightboxProvider } from './components/Lightbox'

export default function App() {
  const [roleKey, setRoleKey] = useState('all')
  const role = roles.find((r) => r.key === roleKey)
  // null = show everything at full strength
  const focus = role.ids ? new Set(role.ids) : null

  return (
    <LightboxProvider>
      <a className="skip" href="#work">Skip to work</a>
      <Nav />
      <main>
        <Hero role={role} roleKey={roleKey} onRole={setRoleKey} />
        <Featured focus={focus} />
        <Projects focus={focus} />
        <Experience />
        <Skills />
        <Contact />
      </main>
    </LightboxProvider>
  )
}
