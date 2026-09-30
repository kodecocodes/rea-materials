import './App.css'

const course = {
  title: 'Modern TypeScript',
  description: 'Master types for safer, clearer code.',
  level: 'Intermediate',
  duration: '6 hours',
  isFavorite: false,
}

function CourseCard() {
  let favoriteMessage = 'Not in your favorites yet'
  if (course.isFavorite) {
    favoriteMessage = 'One of your favorites'
  }

  return (
    <article>
      <h2>{course.title}</h2>
      <p>{course.description}</p>
      <p>Level: {course.level}</p>
      <p>Duration: {course.duration}</p>
      <p>{favoriteMessage}</p>
    </article>
  )
}

function App() {
  return (
    <main>
      <h1>Learning Tracker</h1>
      <p>Your course catalog starts here.</p>
      <CourseCard />
    </main>
  )
}

export default App
