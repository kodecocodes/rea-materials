import { Link } from 'react-router'
import Card from './Card.tsx'
import LevelBadge from './LevelBadge.tsx'
import Button from './Button.tsx'
import type { Course } from '../types/course.ts'

type CourseCardProps = {
  course: Course
  isFavorite: boolean
  inPlan: boolean
  onToggleFavorite: (courseId: string) => void
  onAddToPlan: (courseId: string) => void
  onRemove: (courseId: string) => void
}

function CourseCard({
  course,
  isFavorite,
  inPlan,
  onToggleFavorite,
  onAddToPlan,
  onRemove,
}: CourseCardProps) {
  let meterWidth = 0
  if (course.durationHours !== undefined) {
    meterWidth = Math.min(course.durationHours * 8, 100)
  }

  return (
    <Card>
      <p className="category">{course.category}</p>
      <h2>
        <Link
          to={'/courses/' + course.id}
          className="card-title-link"
        >
          {course.title}
        </Link>
      </h2>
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
        onClick={() => onToggleFavorite(course.id)}
        pressed={isFavorite}
      />
      {inPlan ? (
        <p className="in-plan-note">In your learning plan</p>
      ) : (
        <Button
          label="Add to My Learning"
          onClick={() => onAddToPlan(course.id)}
          variant="ghost"
        />
      )}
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
