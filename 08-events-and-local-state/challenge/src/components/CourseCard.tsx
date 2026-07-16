import { useState } from 'react'
import Card from './Card.tsx'
import LevelBadge from './LevelBadge.tsx'
import Button from './Button.tsx'
import type { Course } from '../types/course.ts'

type CourseCardProps = {
  course: Course
}

function CourseCard({ course }: CourseCardProps) {
  const [isFavorite, setIsFavorite] = useState(course.isFavorite)
  const [detailsVisible, setDetailsVisible] = useState(true)

  let meterWidth = 0
  if (course.durationHours !== undefined) {
    meterWidth = Math.min(course.durationHours * 8, 100)
  }

  function handleFavoriteClick() {
    setIsFavorite(!isFavorite)
  }

  const favoriteLabel = isFavorite
    ? 'Remove favorite'
    : 'Add to favorites'

  function handleDetailsClick() {
    setDetailsVisible(!detailsVisible)
  }

  const detailsLabel = detailsVisible
    ? 'Hide details'
    : 'Show details'

  return (
    <Card>
      <p className="category">{course.category}</p>
      <h2>{course.title}</h2>
      {detailsVisible && (
        <>
          <p className="course-description">
            {course.description}
          </p>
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
        </>
      )}
      <Button
        label={detailsLabel}
        onClick={handleDetailsClick}
        variant="ghost"
        pressed={detailsVisible}
      />
      {isFavorite && (
        <p className="favorite-note">One of your favorites</p>
      )}
      <Button
        label={favoriteLabel}
        onClick={handleFavoriteClick}
        pressed={isFavorite}
      />
    </Card>
  )
}

export default CourseCard
