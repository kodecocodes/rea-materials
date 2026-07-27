// Paste into the browser console, then reload the page.
localStorage.setItem('learning-tracker-favorites', '{oops')
localStorage.setItem(
  'learning-tracker-plan',
  JSON.stringify([
    { courseId: 42, status: 'Planned' },
    { courseId: 'css-layout', status: 'Abandoned' },
    'not even an object',
    { courseId: 'react-basics', status: 'Completed' },
  ]),
)
console.log('Corrupted storage planted. Reload the page.')
