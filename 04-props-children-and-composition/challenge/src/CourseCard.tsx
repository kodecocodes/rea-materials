import Card from './Card.tsx'
import LevelBadge from './LevelBadge.tsx'
import Button from './Button.tsx'

type CourseCardProps = {
  course: {
    title: string
    description: string
    level: string
    durationHours?: number
    isFavorite: boolean
  }
}

function CourseCard({ course }: CourseCardProps) {
  let favoriteMessage = 'Not in your favorites yet'
  if (course.isFavorite) {
    favoriteMessage = 'One of your favorites'
  }

  let durationLabel = 'Self-paced'
  if (course.durationHours !== undefined) {
    durationLabel = course.durationHours + ' hours'
  }

  function noteFavoriteClick() {
    console.log('Favorites arrive in Chapter 8!')
  }

  return (
    <Card>
      <h2>{course.title}</h2>
      <p>{course.description}</p>
      <LevelBadge level={course.level} />
      <p>{durationLabel}</p>
      <p>{favoriteMessage}</p>
      <Button
        label="Add to favorites"
        onClick={noteFavoriteClick}
      />
    </Card>
  )
}

export default CourseCard
