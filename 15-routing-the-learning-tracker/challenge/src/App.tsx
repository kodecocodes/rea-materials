import { useEffect, useReducer, useRef, useState } from 'react'
import './App.css'
import { Route, Routes } from 'react-router'
import Layout from './components/Layout.tsx'
import CatalogPage from './pages/CatalogPage.tsx'
import CourseDetailsPage from './pages/CourseDetailsPage.tsx'
import MyLearningPage from './pages/MyLearningPage.tsx'
import FavoritesPage from './pages/FavoritesPage.tsx'
import NotFoundPage from './pages/NotFoundPage.tsx'
import { learningPlanReducer } from './learningPlan.ts'
import { useCourses } from './hooks/useCourses.ts'
import {
  loadFavoriteIds,
  loadLearningPlan,
  loadPersonalCourses,
} from './storage.ts'
import type { Course, CourseLevel } from './types/course.ts'
import type { LearningStatus } from './types/learning.ts'

const levelFilter: CourseLevel | 'All' = 'All'

const initialFavoriteIds = ['react-basics', 'web-accessibility']

function App() {
  const { request, retry } = useCourses()
  const [personalCourses, setPersonalCourses] = useState(
    loadPersonalCourses,
  )
  const [favoriteIds, setFavoriteIds] = useState(() =>
    loadFavoriteIds(initialFavoriteIds),
  )
  const [learningPlan, dispatch] = useReducer(
    learningPlanReducer,
    undefined,
    loadLearningPlan,
  )
  const [query, setQuery] = useState('')
  const searchInputRef = useRef<HTMLInputElement>(null)

  const catalogCourses =
    request.status === 'success' ? request.courses : []
  const courses = [...catalogCourses, ...personalCourses]

  useEffect(() => {
    localStorage.setItem(
      'learning-tracker-personal',
      JSON.stringify(personalCourses),
    )
  }, [personalCourses])

  useEffect(() => {
    localStorage.setItem(
      'learning-tracker-favorites',
      JSON.stringify(favoriteIds),
    )
  }, [favoriteIds])

  useEffect(() => {
    localStorage.setItem(
      'learning-tracker-plan',
      JSON.stringify(learningPlan),
    )
  }, [learningPlan])

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      const target = event.target
      if (
        target instanceof HTMLInputElement ||
        target instanceof HTMLTextAreaElement
      ) {
        return
      }
      if (event.key === '/') {
        event.preventDefault()
        const input = searchInputRef.current
        if (input !== null) {
          input.focus()
        }
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [])

  let visibleCourses = courses
  if (levelFilter !== 'All') {
    visibleCourses = courses.filter(
      (course) => course.level === levelFilter,
    )
  }

  const trimmedQuery = query.trim().toLowerCase()
  if (trimmedQuery !== '') {
    visibleCourses = visibleCourses.filter((course) =>
      course.title.toLowerCase().includes(trimmedQuery),
    )
  }

  const featuredCourse = courses.find((course) =>
    favoriteIds.includes(course.id),
  )

  const planIds = learningPlan.map((item) => item.courseId)

  function handleAddCourse(
    newCourse: Course,
    markAsFavorite: boolean,
  ) {
    setPersonalCourses((current) => [...current, newCourse])
    if (markAsFavorite) {
      setFavoriteIds((current) => [...current, newCourse.id])
    }
  }

  function handleRemoveCourse(courseId: string) {
    setPersonalCourses((current) =>
      current.filter((course) => course.id !== courseId),
    )
    setFavoriteIds((current) =>
      current.filter((id) => id !== courseId),
    )
    dispatch({ type: 'remove', courseId })
  }

  function handleToggleFavorite(courseId: string) {
    setFavoriteIds((current) =>
      current.includes(courseId)
        ? current.filter((id) => id !== courseId)
        : [...current, courseId],
    )
  }

  function handleAddToPlan(courseId: string) {
    dispatch({ type: 'add', courseId })
  }

  function handleSetStatus(
    courseId: string,
    status: LearningStatus,
  ) {
    dispatch({ type: 'setStatus', courseId, status })
  }

  function handleFocusSearch() {
    const input = searchInputRef.current
    if (input !== null) {
      input.focus()
    }
  }

  let emptyMessage = 'No courses match this level yet.'
  if (courses.length === 0) {
    emptyMessage = 'The catalog is empty — add a course below.'
  } else if (trimmedQuery !== '') {
    emptyMessage = 'No courses match "' + query.trim() + '".'
  }

  return (
    <Routes>
      <Route
        element={<Layout favoriteCount={favoriteIds.length} />}
      >
        <Route
          index
          element={
            <CatalogPage
              request={request}
              onRetry={retry}
              courses={courses}
              visibleCourses={visibleCourses}
              emptyMessage={emptyMessage}
              featuredCourse={featuredCourse}
              query={query}
              onQueryChange={setQuery}
              searchInputRef={searchInputRef}
              onFocusSearch={handleFocusSearch}
              favoriteIds={favoriteIds}
              planIds={planIds}
              onToggleFavorite={handleToggleFavorite}
              onAddToPlan={handleAddToPlan}
              onRemoveCourse={handleRemoveCourse}
              onAddCourse={handleAddCourse}
            />
          }
        />
        <Route
          path="courses/:courseId"
          element={
            <CourseDetailsPage
              request={request}
              onRetry={retry}
              courses={courses}
              favoriteIds={favoriteIds}
              planIds={planIds}
              onToggleFavorite={handleToggleFavorite}
              onAddToPlan={handleAddToPlan}
            />
          }
        />
        <Route
          path="my-learning"
          element={
            <MyLearningPage
              items={learningPlan}
              courses={courses}
              onSetStatus={handleSetStatus}
            />
          }
        />
        <Route
          path="favorites"
          element={
            <FavoritesPage
              request={request}
              onRetry={retry}
              courses={courses}
              favoriteIds={favoriteIds}
              planIds={planIds}
              onToggleFavorite={handleToggleFavorite}
              onAddToPlan={handleAddToPlan}
              onRemoveCourse={handleRemoveCourse}
            />
          }
        />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}

export default App
