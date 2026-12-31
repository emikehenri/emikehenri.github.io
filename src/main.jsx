import React, { useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import {
  ClerkProvider,
  SignIn,
  UserButton,
  useUser,
} from '@clerk/react'
import {
  ArrowUpRight,
  Mail,
  MapPin,
  Plus,
  Pencil,
  Trash2,
  Upload,
  X,
  Code2,
  Menu,
} from 'lucide-react'
import './style.css'

import unifeedImage from '../assets/MikeFolio-logo/unifeed.png'
import recipeImage from '../assets/MikeFolio-logo/recipe_app.png'

const defaultProjects = [
  {
    id: 'unifeed',
    title: 'Unifeed',
    category: 'Newsletter platform',
    description: 'A focused editorial experience for reading, managing, and discovering curated content.',
    image: unifeedImage,
    tags: ['HTML', 'CSS', 'JavaScript'],
    liveUrl: 'https://emikehenri.github.io/Unifeedblog/src/index.html',
    githubUrl: 'https://github.com/emikehenri',
  },
  {
    id: 'recipe',
    title: 'Recipe Realm',
    category: 'Recipe search app',
    description: 'A clean food discovery app for finding recipes and exploring meal ideas.',
    image: recipeImage,
    tags: ['JavaScript', 'API', 'Responsive UI'],
    liveUrl: 'https://emikehenri.github.io/recipeApp/src/index.html',
    githubUrl: 'https://github.com/emikehenri',
  },
]

const emptyProject = {
  title: '',
  category: '',
  description: '',
  image: '',
  tags: '',
  liveUrl: '',
  githubUrl: '',
}

function App() {
  const [projects, setProjects] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('mikefolio-projects')) || defaultProjects
    } catch {
      return defaultProjects
    }
  })
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    localStorage.setItem('mikefolio-projects', JSON.stringify(projects))
  }, [projects])

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setMobileOpen(false)
  }

  return (
    <div className="min-h-screen bg-[#09090b] text-white">
      <header className="fixed inset-x-0 top-0 z-40 border-b border-white/8 bg-[#09090b]/85 backdrop-blur-xl">
        <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">
          <button onClick={() => scrollTo('home')} className="flex items-center gap-3 text-left">
            <span className="grid size-9 place-items-center rounded-full bg-[#d6ff45] text-[#09090b]">
              <Code2 size={18} strokeWidth={2.5} />
            </span>
            <span className="text-sm font-semibold tracking-[0.18em]">MIKE EDralIN</span>
          </button>
          <div className="hidden items-center gap-8 text-sm text-zinc-400 md:flex">
            <button onClick={() => scrollTo('about')} className="nav-link">About</button>
            <button onClick={() => scrollTo('projects')} className="nav-link">Work</button>
            <button onClick={() => scrollTo('contact')} className="nav-link">Contact</button>
          </div>
          <button onClick={() => scrollTo('contact')} className="hidden rounded-full border border-white/15 px-5 py-2.5 text-sm font-medium transition hover:border-[#d6ff45] hover:text-[#d6ff45] md:block">
            Let's talk
          </button>
          <button onClick={() => setMobileOpen(!mobileOpen)} className="grid size-10 place-items-center rounded-full border border-white/10 md:hidden" aria-label="Toggle menu">
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </nav>
        {mobileOpen && (
          <div className="border-t border-white/8 px-5 py-5 md:hidden">
            {['about', 'projects', 'contact'].map((item) => (
              <button key={item} onClick={() => scrollTo(item)} className="block w-full py-3 text-left capitalize text-zinc-300">
                {item}
              </button>
            ))}
          </div>
        )}
      </header>

      <main>
        <section id="home" className="relative flex min-h-[820px] items-end overflow-hidden px-5 pb-16 pt-32 sm:px-8 lg:min-h-screen lg:px-10 lg:pb-20">
          <div className="hero-grid absolute inset-0" />
          <div className="absolute right-[-12%] top-[18%] size-[520px] rounded-full bg-[#d6ff45]/5 blur-[120px]" />
          <div className="mx-auto w-full max-w-7xl">
            <div className="grid items-end gap-14 lg:grid-cols-[1.35fr_.65fr]">
              <div className="relative z-10">
                <div className="mb-8 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-zinc-400">
                  <span className="size-2 rounded-full bg-[#d6ff45] shadow-[0_0_18px_#d6ff45]" />
                  Available for work
                </div>
                <h1 className="max-w-[900px] text-[clamp(4.25rem,10vw,9.25rem)] font-semibold leading-[0.82] tracking-[-0.075em]">
                  Building
                  <span className="block text-[#d6ff45]">digital</span>
                  <span className="block">experiences.</span>
                </h1>
                <div className="mt-10 flex flex-col gap-6 sm:flex-row sm:items-center">
                  <button onClick={() => scrollTo('projects')} className="group flex h-14 items-center justify-between rounded-full bg-[#d6ff45] px-7 text-sm font-bold text-[#09090b] sm:w-44">
                    Explore work
                    <ArrowUpRight className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" size={18} />
                  </button>
                  <p className="max-w-sm text-sm leading-7 text-zinc-400">
                    Frontend developer crafting thoughtful, accessible interfaces with clean code and a sharp eye for detail.
                  </p>
                </div>
              </div>

              <div className="relative hidden lg:block">
                <div className="ml-auto w-[290px] rotate-3 rounded-2xl border border-white/10 bg-white/[0.035] p-5 backdrop-blur-sm">
                  <div className="mb-5 flex items-center justify-between">
                    <span className="text-xs text-zinc-500">/ about-me.js</span>
                    <span className="flex gap-1.5"><i className="size-2 rounded-full bg-red-400" /><i className="size-2 rounded-full bg-yellow-400" /><i className="size-2 rounded-full bg-green-400" /></span>
                  </div>
                  <div className="space-y-2 font-mono text-xs leading-6">
                    <p><span className="text-[#d6ff45]">const</span> developer = {'{'}</p>
                    <p className="pl-4">name: <span className="text-sky-300">'Mike'</span>,</p>
                    <p className="pl-4">role: <span className="text-sky-300">'Frontend'</span>,</p>
                    <p className="pl-4">passion: <span className="text-sky-300">'Building'</span></p>
                    <p>{'}'}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="about" className="border-t border-white/8 px-5 py-24 sm:px-8 lg:px-10 lg:py-32">
          <div className="mx-auto grid max-w-7xl gap-16 lg:grid-cols-[.7fr_1.3fr]">
            <div>
              <p className="section-label">01 / About</p>
            </div>
            <div>
              <h2 className="max-w-4xl text-4xl font-medium leading-tight tracking-[-0.045em] sm:text-6xl lg:text-7xl">
                I turn complex problems into <span className="text-zinc-500">simple, human experiences.</span>
              </h2>
              <div className="mt-12 grid gap-8 border-t border-white/10 pt-8 sm:grid-cols-2">
                <p className="text-base leading-8 text-zinc-400">
                  I'm a Customer Experience professional transitioning into frontend development, bringing empathy, clear communication, and a problem-solving mindset to every interface.
                </p>
                <div className="grid grid-cols-2 gap-4">
                  {['HTML & CSS', 'JavaScript', 'React', 'Tailwind CSS'].map((skill) => (
                    <div key={skill} className="rounded-xl border border-white/8 bg-white/[0.02] px-4 py-5 text-sm text-zinc-300">{skill}</div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="projects" className="border-t border-white/8 px-5 py-24 sm:px-8 lg:px-10 lg:py-32">
          <div className="mx-auto max-w-7xl">
            <div className="mb-14 flex items-end justify-between gap-6">
              <div>
                <p className="section-label">02 / Selected work</p>
                <h2 className="mt-5 text-5xl font-medium tracking-[-0.055em] sm:text-7xl">Projects</h2>
              </div>
            </div>

            {projects.length === 0 ? (
              <div className="grid min-h-72 place-items-center rounded-3xl border border-dashed border-white/15 text-center">
                <div>
                  <p className="text-zinc-400">No projects yet.</p>
                </div>
              </div>
            ) : (
              <div className="grid gap-8 lg:grid-cols-2">
                {projects.map((project, index) => (
                  <article key={project.id} className="project-card group">
                    <div className="relative aspect-[16/10] overflow-hidden rounded-t-[22px] bg-zinc-900">
                      {project.image ? (
                        <img src={project.image} alt="" className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.03]" />
                      ) : (
                        <div className="grid h-full place-items-center bg-[radial-gradient(circle_at_top_right,#d6ff4522,transparent_45%),#18181b]">
                          <Code2 size={48} className="text-zinc-600" />
                        </div>
                      )}
                      <span className="absolute left-5 top-5 rounded-full border border-white/10 bg-black/60 px-3 py-1.5 text-xs backdrop-blur-md">
                        0{index + 1}
                      </span>
                    </div>
                    <div className="rounded-b-[22px] border border-t-0 border-white/8 p-6 sm:p-8">
                      <p className="mb-3 text-xs uppercase tracking-[0.16em] text-[#d6ff45]">{project.category || 'Web project'}</p>
                      <div className="flex items-start justify-between gap-4">
                        <h3 className="text-3xl font-medium tracking-[-0.04em]">{project.title}</h3>
                        {project.liveUrl && (
                          <a href={project.liveUrl} target="_blank" rel="noreferrer" className="grid size-11 shrink-0 place-items-center rounded-full border border-white/12 transition hover:border-[#d6ff45] hover:text-[#d6ff45]" aria-label={`Open ${project.title}`}>
                            <ArrowUpRight size={18} />
                          </a>
                        )}
                      </div>
                      <p className="mt-4 max-w-xl leading-7 text-zinc-400">{project.description}</p>
                      <div className="mt-6 flex flex-wrap gap-2">
                        {project.tags.map((tag) => (
                          <span key={tag} className="rounded-full border border-white/10 px-3 py-1.5 text-xs text-zinc-400">{tag}</span>
                        ))}
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </section>

        <section id="contact" className="px-5 pb-8 sm:px-8 lg:px-10">
          <div className="mx-auto max-w-7xl rounded-[28px] bg-[#d6ff45] px-6 py-16 text-[#09090b] sm:px-10 lg:px-14 lg:py-20">
            <div className="flex flex-col justify-between gap-12 lg:flex-row lg:items-end">
              <div>
                <p className="mb-5 text-xs font-bold uppercase tracking-[0.18em]">03 / Contact</p>
                <h2 className="max-w-3xl text-5xl font-semibold leading-[0.95] tracking-[-0.06em] sm:text-7xl">Have a project in mind?</h2>
              </div>
              <a href="mailto:mikeedralin@gmail.com" className="group flex h-16 items-center justify-between rounded-full bg-[#09090b] px-7 text-sm font-semibold text-white sm:w-64">
                Start a conversation
                <Mail size={18} className="transition-transform group-hover:translate-x-1" />
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="px-5 py-8 sm:px-8 lg:px-10">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 text-sm text-zinc-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2027 Mike Edralin</p>
          <div className="flex items-center gap-5">
            <span className="flex items-center gap-2"><MapPin size={14} /> Philippines</span>
            <a href="https://github.com/emikehenri" target="_blank" rel="noreferrer" className="hover:text-white">GitHub</a>
            <a href="#" className="hover:text-white">LinkedIn</a>
          </div>
        </div>
      </footer>

    </div>
  )
}

function AdminPage() {
  const { user, isLoaded } = useUser()
  const [projects, setProjects] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('mikefolio-projects')) || defaultProjects
    } catch {
      return defaultProjects
    }
  })
  const [modalOpen, setModalOpen] = useState(false)
  const [editingProject, setEditingProject] = useState(null)
  const [form, setForm] = useState(emptyProject)

  useEffect(() => {
    localStorage.setItem('mikefolio-projects', JSON.stringify(projects))
  }, [projects])

  if (!isLoaded) {
    return <div className="grid min-h-screen place-items-center bg-[#09090b] text-zinc-400">Loading account...</div>
  }

  const adminUserId = import.meta.env.VITE_CLERK_ADMIN_USER_ID
  const adminEmail = import.meta.env.VITE_CLERK_ADMIN_EMAIL
  const email = user?.primaryEmailAddress?.emailAddress
  const isOwner = Boolean(
    (adminUserId && user?.id === adminUserId) ||
    (adminEmail && email?.toLowerCase() === adminEmail.toLowerCase()),
  )

  if (!isOwner) {
    return (
      <div className="grid min-h-screen place-items-center bg-[#09090b] px-5 text-center">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-red-400">Unauthorized</p>
          <h1 className="mt-4 text-4xl font-semibold">This area is restricted.</h1>
          <p className="mt-3 text-zinc-400">Signed-in as {email || 'unknown user'}.</p>
          <a href="/" className="mt-8 inline-flex rounded-full bg-white px-6 py-3 text-sm font-bold text-black">Return home</a>
        </div>
      </div>
    )
  }

  const openCreate = () => {
    setEditingProject(null)
    setForm(emptyProject)
    setModalOpen(true)
  }

  const openEdit = (project) => {
    setEditingProject(project)
    setForm({ ...project, tags: project.tags.join(', ') })
    setModalOpen(true)
  }

  const handleImage = (event) => {
    const file = event.target.files?.[0]
    if (!file) return
    if (file.size > 2 * 1024 * 1024) {
      alert('Please choose an image smaller than 2 MB.')
      return
    }
    const reader = new FileReader()
    reader.onload = () => setForm((current) => ({ ...current, image: reader.result }))
    reader.readAsDataURL(file)
  }

  const submitProject = (event) => {
    event.preventDefault()
    const payload = {
      ...form,
      id: editingProject?.id || `project-${Date.now()}`,
      tags: form.tags.split(',').map((tag) => tag.trim()).filter(Boolean),
    }
    setProjects((current) =>
      editingProject
        ? current.map((project) => (project.id === editingProject.id ? payload : project))
        : [payload, ...current],
    )
    setModalOpen(false)
  }

  const deleteProject = (id) => {
    if (window.confirm('Remove this project from your portfolio?')) {
      setProjects((current) => current.filter((project) => project.id !== id))
    }
  }

  return (
    <div className="min-h-screen bg-[#09090b] px-5 py-8 text-white sm:px-8 lg:px-10">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 flex items-center justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#d6ff45]">Private admin</p>
            <h1 className="mt-2 text-4xl font-semibold tracking-[-0.04em]">Project manager</h1>
          </div>
          <UserButton />
        </div>

        <div className="mb-6 flex items-center justify-between rounded-2xl border border-white/10 p-5">
          <p className="text-sm text-zinc-400">{projects.length} project{projects.length === 1 ? '' : 's'}</p>
          <button onClick={openCreate} className="flex items-center gap-2 rounded-full bg-[#d6ff45] px-5 py-3 text-sm font-bold text-black">
            <Plus size={17} /> Add project
          </button>
        </div>

        <div className="grid gap-4">
          {projects.map((project) => (
            <article key={project.id} className="flex flex-col gap-5 rounded-2xl border border-white/10 p-5 sm:flex-row sm:items-center">
              {project.image ? (
                <img src={project.image} alt="" className="h-32 w-full rounded-xl object-cover sm:w-44" />
              ) : (
                <div className="grid h-32 w-full place-items-center rounded-xl bg-white/5 sm:w-44"><Code2 className="text-zinc-600" /></div>
              )}
              <div className="min-w-0 flex-1">
                <p className="text-xs uppercase tracking-[0.14em] text-[#d6ff45]">{project.category || 'Web project'}</p>
                <h2 className="mt-2 text-xl font-semibold">{project.title}</h2>
                <p className="mt-2 line-clamp-2 text-sm text-zinc-400">{project.description}</p>
              </div>
              <div className="flex gap-2">
                <button onClick={() => openEdit(project)} className="grid size-10 place-items-center rounded-full border border-white/10 hover:border-[#d6ff45] hover:text-[#d6ff45]" aria-label={`Edit ${project.title}`}>
                  <Pencil size={16} />
                </button>
                <button onClick={() => deleteProject(project.id)} className="grid size-10 place-items-center rounded-full border border-white/10 hover:border-red-500 hover:text-red-400" aria-label={`Delete ${project.title}`}>
                  <Trash2 size={16} />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {modalOpen && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-black/75 p-4 backdrop-blur-md" role="dialog" aria-modal="true">
          <div className="max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-white/10 bg-[#111113] shadow-2xl">
            <div className="flex items-center justify-between border-b border-white/8 px-6 py-5">
              <h2 className="text-xl font-semibold">{editingProject ? 'Update project' : 'Add new project'}</h2>
              <button onClick={() => setModalOpen(false)} className="grid size-10 place-items-center rounded-full border border-white/10" aria-label="Close"><X size={18} /></button>
            </div>
            <form onSubmit={submitProject} className="space-y-5 p-6">
              <div className="grid gap-5 sm:grid-cols-2">
                <label className="field">Project title<input required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} /></label>
                <label className="field">Category<input value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} /></label>
              </div>
              <label className="field">Description<textarea required rows="3" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} /></label>
              <label className="field">Technologies<input value={form.tags} onChange={(e) => setForm({ ...form, tags: e.target.value })} /><span className="text-xs text-zinc-600">Separate with commas</span></label>
              <div className="grid gap-5 sm:grid-cols-2">
                <label className="field">Live URL<input type="url" value={form.liveUrl} onChange={(e) => setForm({ ...form, liveUrl: e.target.value })} /></label>
                <label className="field">GitHub URL<input type="url" value={form.githubUrl} onChange={(e) => setForm({ ...form, githubUrl: e.target.value })} /></label>
              </div>
              <label className="block cursor-pointer rounded-2xl border border-dashed border-white/15 p-5">
                <input type="file" accept="image/*" onChange={handleImage} className="hidden" />
                <div className="flex items-center gap-4">
                  {form.image ? <img src={form.image} alt="" className="size-16 rounded-xl object-cover" /> : <span className="grid size-16 place-items-center rounded-xl bg-white/5"><Upload size={20} /></span>}
                  <div><p className="text-sm font-medium">Upload project screenshot</p><p className="mt-1 text-xs text-zinc-500">PNG, JPG or WEBP · Max 2 MB</p></div>
                </div>
              </label>
              <div className="flex justify-end gap-3">
                <button type="button" onClick={() => setModalOpen(false)} className="px-5 py-3 text-sm text-zinc-400">Cancel</button>
                <button type="submit" className="rounded-full bg-[#d6ff45] px-6 py-3 text-sm font-bold text-black">{editingProject ? 'Save changes' : 'Publish project'}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

function AdminRoute() {
  const { isLoaded, isSignedIn } = useUser()

  if (!isLoaded) {
    return <div className="grid min-h-screen place-items-center bg-[#09090b] text-zinc-400">Loading account...</div>
  }

  if (!isSignedIn) {
    return (
      <div className="grid min-h-screen place-items-center bg-[#09090b] px-5">
        <SignIn routing="path" path="/admin" />
      </div>
    )
  }

  return <AdminPage />
}

function Root() {
  const publishableKey = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY
  const isAdmin = window.location.pathname === '/admin'

  if (isAdmin && !publishableKey) {
    return (
      <div className="grid min-h-screen place-items-center bg-[#09090b] px-5 text-center text-white">
        <div>
          <h1 className="text-3xl font-semibold">Clerk is not configured</h1>
          <p className="mt-3 text-zinc-400">Add VITE_CLERK_PUBLISHABLE_KEY to Vercel environment variables.</p>
        </div>
      </div>
    )
  }

  if (isAdmin) {
    return (
      <ClerkProvider publishableKey={publishableKey}>
        <AdminRoute />
      </ClerkProvider>
    )
  }

  return <App />
}

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Root />
  </React.StrictMode>,
)
