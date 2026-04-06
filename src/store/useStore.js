import { create } from 'zustand'
import { api } from '../api'

const useStore = create((set, get) => ({
  // --- User ---
  user: null,
  userLoading: false,
  userError: null,

  fetchUser: async () => {
    set({ userLoading: true, userError: null })
    try {
      const user = await api.getUser()
      set({ user, userLoading: false })
    } catch (error) {
      set({ userError: error.message, userLoading: false })
    }
  },

  // --- Projects ---
  projects: [],
  projectsLoading: false,
  projectsError: null,
  selectedProject: null,

  fetchProjects: async () => {
    set({ projectsLoading: true, projectsError: null })
    try {
      const projects = await api.getProjects()
      set({ projects, projectsLoading: false })
    } catch (error) {
      set({ projectsError: error.message, projectsLoading: false })
    }
  },

  selectProject: (project) => set({ selectedProject: project }),

  // --- Leaderboard ---
  leaderboard: [],
  leaderboardLoading: false,
  leaderboardError: null,

  fetchLeaderboard: async () => {
    set({ leaderboardLoading: true, leaderboardError: null })
    try {
      const leaderboard = await api.getLeaderboard()
      set({ leaderboard, leaderboardLoading: false })
    } catch (error) {
      set({ leaderboardError: error.message, leaderboardLoading: false })
    }
  },

  // --- Notes ---
  noteSubmitting: false,
  noteSuccess: false,
  noteError: null,

  submitNote: async (note) => {
    set({ noteSubmitting: true, noteError: null, noteSuccess: false })
    try {
      await api.postNote(note)
      set({ noteSubmitting: false, noteSuccess: true })
      setTimeout(() => set({ noteSuccess: false }), 3000)
    } catch (error) {
      set({ noteError: error.message, noteSubmitting: false })
    }
  },

  // --- UI State ---
  activeMenu: 'Dashboard',
  sidebarOpen: false,
  activeTab: 'corsi',

  setActiveMenu: (menu) => set({ activeMenu: menu }),
  toggleSidebar: () => set((s) => ({ sidebarOpen: !s.sidebarOpen })),
  setActiveTab: (tab) => set({ activeTab: tab }),
}))

export default useStore
