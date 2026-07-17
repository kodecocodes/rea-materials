import { useState } from 'react'
import Card from './Card.tsx'
import LevelBadge from './LevelBadge.tsx'
import Button from './Button.tsx'
import type { Course } from '../types/course.ts'

type CourseCardProps = {
  course: Course
  onRemove: (courseId: string) => void
}

function CourseCard({ course, onRemove }: CourseCardProps) {
  const [isFavorite, setIsFavorite] = useState(course.isFavorite)

  let meterWidth = 0
  if (course.durationHours !== undefined) {
    meterWidth = Math.min(course.durationHours * 8, 100)
  }

  function handleFavoriteClick() {
    setIsFavorite((current) => !current)
  }

  return (
    <Card>
      <p className="category">{course.category}</p>
      <h2>{course.title}</h2>
      <p className="course-description">{course.description}</p>
      <LevelBadge level={course.level} />
      <p className="duration">
        {course.durationHours !== undefined
          ? course.durationHours + ' hours'
          : 'Self-paced'}
      </p>
      {course.durationHours !== undefined && (
        <div className="duration-meter" aria-hidden="true">
          <div
            className="duration-fill"
            style={{ width: meterWidth + '%' }}
          />
        </div>
      )}
      {isFavorite && (
        <p className="favorite-note">One of your favorites</p>
      )}
      <Button
        label="Favorite"
        onClick={handleFavoriteClick}
        pressed={isFavorite}
      />
      {course.isPersonal && (
        <Button
          label="Remove from catalog"
          variant="ghost"
          onClick={() => onRemove(course.id)}
        />
      )}
    </Card>
  )
}

export default CourseCard
