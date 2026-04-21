import { defineStore } from 'pinia'
import { ref } from 'vue'
import * as projectService from '@/services/projectService'

export const useProjectStore = defineStore('projects', () => {
  const projects = ref([])
  const currentProject = ref(null)
  const categories = ref([])
  const activeCategory = ref('all')
  const loading = ref(false)
  const total = ref(0)

  async function fetchProjects(params = {}) {
    loading.value = true
    try {
      const res = await projectService.getProjects(params)
      projects.value = res.data.data
      total.value = res.data.total
    } finally {
      loading.value = false
    }
  }

  async function fetchProject(slug) {
    loading.value = true
    try {
      const res = await projectService.getProject(slug)
      currentProject.value = res.data
    } finally {
      loading.value = false
    }
  }

  async function createProject(data) {
    const res = await projectService.createProject(data)
    projects.value.unshift(res.data)
    return res.data
  }

  async function updateProject(id, data) {
    const res = await projectService.updateProject(id, data)
    const idx = projects.value.findIndex(p => p.id === id)
    if (idx > -1) projects.value[idx] = res.data
    return res.data
  }

  async function deleteProject(id) {
    await projectService.deleteProject(id)
    projects.value = projects.value.filter(p => p.id !== id)
  }

  const filteredProjects = () => {
    if (activeCategory.value === 'all') return projects.value
    return projects.value.filter(p => p.Category?.slug === activeCategory.value)
  }

  return {
    projects, currentProject, categories, activeCategory,
    loading, total, filteredProjects,
    fetchProjects, fetchProject, createProject, updateProject, deleteProject
  }
})
