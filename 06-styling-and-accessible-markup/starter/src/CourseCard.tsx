import Card from './Card.tsx'
import LevelBadge from './LevelBadge.tsx'
import Button from './Button.tsx'
import type { Course } from './courses.ts'

type CourseCardProps = {
  course: Course
}

function CourseCard({ course }: CourseCardProps) {
  function noteFavoriteClick() {
    console.log('Favorites arrive in Chapter 8!')
  }

  return (
    <Card>
      <h2>{course.title}</h2>
      <p>{course.description}</p>
      <LevelBadge level={course.level} />
      <p>
        {course.durationHours !== undefined
          ? course.durationHours + ' hours'
          : 'Self-paced'}
      </p>
      {course.isFavorite && <p>One of your favorites</p>}
      <Button
        label="Add to favorites"
        onClick={noteFavoriteClick}
      />
    </Card>
  )
}

export default CourseCard
