import { useState } from 'react'
import type { ChangeEvent, FormEvent } from 'react'
import type {
  Course,
  CourseCategory,
  CourseLevel,
} from '../types/course.ts'

type CourseFormState = {
  title: string
  description: string
  duration: string
  category: CourseCategory
  level: CourseLevel
  isFavorite: boolean
}

type FormErrors = {
  title?: string
  description?: string
  duration?: string
}

const emptyForm: CourseFormState = {
  title: '',
  description: '',
  duration: '',
  category: 'Frontend',
  level: 'Beginner',
  isFavorite: false,
}

const categories: CourseCategory[] = [
  'Frontend',
  'Languages',
  'Design',
]

const levels: CourseLevel[] = [
  'Beginner',
  'Intermediate',
  'Advanced',
]

type AddCourseFormProps = {
  onAdd: (course: Course) => void
}

function AddCourseForm({ onAdd }: AddCourseFormProps) {
  const [form, setForm] = useState(emptyForm)
  const [errors, setErrors] = useState<FormErrors>({})
  const [successMessage, setSuccessMessage] = useState('')

  function handleTitleChange(
    event: ChangeEvent<HTMLInputElement>,
  ) {
    setForm({ ...form, title: event.target.value })
  }

  function handleCategoryChange(
    event: ChangeEvent<HTMLSelectElement>,
  ) {
    const value = categories.find(
      (category) => category === event.target.value,
    )
    if (value !== undefined) {
      setForm({ ...form, category: value })
    }
  }

  function handleLevelChange(
    event: ChangeEvent<HTMLSelectElement>,
  ) {
    const value = levels.find(
      (level) => level === event.target.value,
    )
    if (value !== undefined) {
      setForm({ ...form, level: value })
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const nextErrors: FormErrors = {}
    if (form.title.trim() === '') {
      nextErrors.title = 'Give the course a title.'
    }
    if (form.description.trim() === '') {
      nextErrors.description =
        'Describe the course in a sentence.'
    }
    const trimmedDuration = form.duration.trim()
    if (trimmedDuration !== '') {
      const hours = Number(trimmedDuration)
      if (!Number.isFinite(hours) || hours <= 0) {
        nextErrors.duration =
          'Duration must be a positive number of hours.'
      }
    }
    setErrors(nextErrors)

    const hasErrors =
      nextErrors.title !== undefined ||
      nextErrors.description !== undefined ||
      nextErrors.duration !== undefined
    if (hasErrors) {
      setSuccessMessage('')
      return
    }

    const newCourse: Course = {
      id: crypto.randomUUID(),
      title: form.title.trim(),
      description: form.description.trim(),
      category: form.category,
      level: form.level,
      isFavorite: form.isFavorite,
    }
    if (trimmedDuration !== '') {
      newCourse.durationHours = Number(trimmedDuration)
    }
    onAdd(newCourse)
    setForm(emptyForm)
    setSuccessMessage(
      'Added "' + newCourse.title + '" to the catalog.',
    )
  }

  return (
    <form className="add-course-form" onSubmit={handleSubmit}>
      <h2>Add a Personal Course</h2>
      <div className="field">
        <label htmlFor="course-title">Title</label>
        <input
          id="course-title"
          type="text"
          value={form.title}
          onChange={handleTitleChange}
          aria-invalid={errors.title !== undefined}
          aria-describedby={
            errors.title === undefined
              ? undefined
              : 'course-title-error'
          }
        />
        {errors.title !== undefined && (
          <p id="course-title-error" className="field-error">
            {errors.title}
          </p>
        )}
      </div>
      <div className="field">
        <label htmlFor="course-description">Description</label>
        <textarea
          id="course-description"
          rows={3}
          value={form.description}
          onChange={(event) =>
            setForm({ ...form, description: event.target.value })
          }
          aria-invalid={errors.description !== undefined}
          aria-describedby={
            errors.description === undefined
              ? undefined
              : 'course-description-error'
          }
        />
        {errors.description !== undefined && (
          <p
            id="course-description-error"
            className="field-error"
          >
            {errors.description}
          </p>
        )}
      </div>
      <div className="field">
        <label htmlFor="course-duration">
          Duration in hours (optional)
        </label>
        <input
          id="course-duration"
          type="text"
          value={form.duration}
          onChange={(event) =>
            setForm({ ...form, duration: event.target.value })
          }
          aria-invalid={errors.duration !== undefined}
          aria-describedby={
            errors.duration === undefined
              ? undefined
              : 'course-duration-error'
          }
        />
        {errors.duration !== undefined && (
          <p id="course-duration-error" className="field-error">
            {errors.duration}
          </p>
        )}
      </div>
      <div className="field">
        <label htmlFor="course-category">Category</label>
        <select
          id="course-category"
          value={form.category}
          onChange={handleCategoryChange}
        >
          {categories.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>
      </div>
      <div className="field">
        <label htmlFor="course-level">Level</label>
        <select
          id="course-level"
          value={form.level}
          onChange={handleLevelChange}
        >
          {levels.map((level) => (
            <option key={level} value={level}>
              {level}
            </option>
          ))}
        </select>
      </div>
      <label className="checkbox-label">
        <input
          type="checkbox"
          checked={form.isFavorite}
          onChange={(event) =>
            setForm({ ...form, isFavorite: event.target.checked })
          }
        />
        Add to my favorites right away
      </label>
      <button type="submit" className="button primary">
        Add course
      </button>
      {successMessage !== '' && (
        <p className="success-note" role="status">
          {successMessage}
        </p>
      )}
    </form>
  )
}

export default AddCourseForm
