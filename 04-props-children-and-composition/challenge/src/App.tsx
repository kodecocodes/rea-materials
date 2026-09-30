import './App.css'
import PageHeader from './PageHeader.tsx'
import SectionHeading from './SectionHeading.tsx'
import CourseCard from './CourseCard.tsx'
import {
  reactBasics,
  cssLayout,
  modernTypescript,
} from './courses.ts'

function App() {
  return (
    <main>
      <PageHeader />
      <SectionHeading
        title="Course Catalog"
        subtitle="Three courses and counting."
      />
      <CourseCard course={reactBasics} />
      <CourseCard course={cssLayout} />
      <CourseCard course={modernTypescript} />
    </main>
  )
}

export default App
