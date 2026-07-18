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
  category: CourseCategory
  level: CourseLevel
  isFavorite: boolean
}

type FormErrors = {
  title?: string
  description?: string
}

type SubmitResult =
  | { kind: 'idle' }
  | { kind: 'invalid'; errors: FormErrors }
  | { kind: 'added'; title: string }

const emptyForm: CourseFormState = {
  title: '',
  description: '',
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
  onAdd: (course: Course, markAsFavorite: boolean) => void
}

function AddCourseForm({ onAdd }: AddCourseFormProps) {
  const [form, setForm] = useState(emptyForm)
  const [result, setResult] = useState<SubmitResult>({
    kind: 'idle',
  })

  const errors =
    result.kind === 'invalid' ? result.errors : {}

  function updateForm(next: CourseFormState) {
    setForm(next)
    if (result.kind === 'added') {
      setResult({ kind: 'idle' })
    }
  }

  function handleTitleChange(
    event: ChangeEvent<HTMLInputElement>,
  ) {
    updateForm({ ...form, title: event.target.value })
  }

  function handleCategoryChange(
    event: ChangeEvent<HTMLSelectElement>,
  ) {
    const value = categories.find(
      (category) => category === event.target.value,
    )
    if (value !== undefined) {
      updateForm({ ...form, category: value })
    }
  }

  function handleLevelChange(
    event: ChangeEvent<HTMLSelectElement>,
  ) {
    const value = levels.find(
      (level) => level === event.target.value,
    )
    if (value !== undefined) {
      updateForm({ ...form, level: value })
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
    const hasErrors =
      nextErrors.title !== undefined ||
      nextErrors.description !== undefined
    if (hasErrors) {
      setResult({ kind: 'invalid', errors: nextErrors })
      return
    }

    const newCourse: Course = {
      id: crypto.randomUUID(),
      title: form.title.trim(),
      description: form.description.trim(),
      category: form.category,
      level: form.level,
      isPersonal: true,
    }
    onAdd(newCourse, form.isFavorite)
    setForm(emptyForm)
    setResult({ kind: 'added', title: newCourse.title })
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
            updateForm({ ...form, description: event.target.value })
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
            updateForm({ ...form, isFavorite: event.target.checked })
          }
        />
        Add to my favorites right away
      </label>
      <button type="submit" className="button primary">
        Add course
      </button>
      {result.kind === 'added' && (
        <p className="success-note" role="status">
          Added "{result.title}" to the catalog.
        </p>
      )}
    </form>
  )
}

export default AddCourseForm
