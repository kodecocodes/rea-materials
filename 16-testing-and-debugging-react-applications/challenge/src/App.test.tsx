import { describe, expect, it, vi } from 'vitest'
import {
  render,
  screen,
  within,
} from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router'
import App from './App.tsx'
import { ThemeProvider } from './ThemeProvider.tsx'
import { testCourses } from './test/testCourses.ts'

vi.mock('./api/fetchCourses.ts', () => ({
  fetchCourses: async () => testCourses,
}))

function renderApp(initialPath = '/') {
  return render(
    <ThemeProvider>
      <MemoryRouter initialEntries={[initialPath]}>
        <App />
      </MemoryRouter>
    </ThemeProvider>,
  )
}

function cardFor(title: string) {
  const card = screen
    .getByRole('link', { name: title })
    .closest('article')
  if (card === null) {
    throw new Error('No card found for ' + title)
  }
  return within(card)
}

describe('the catalog page', () => {
  it('shows courses once loading finishes', async () => {
    renderApp()

    expect(screen.getByRole('status')).toHaveTextContent(
      'Loading courses…',
    )

    expect(
      await screen.findByRole('link', {
        name: 'React Basics',
      }),
    ).toBeInTheDocument()
    expect(
      screen.getByText('Showing 2 of 2 courses'),
    ).toBeInTheDocument()
  })

  it('narrows the list as you search', async () => {
    const user = userEvent.setup()
    renderApp()
    await screen.findByRole('link', {
      name: 'React Basics',
    })

    await user.type(
      screen.getByRole('searchbox', {
        name: 'Search courses',
      }),
      'css',
    )

    expect(
      screen.queryByRole('link', { name: 'React Basics' }),
    ).not.toBeInTheDocument()
    expect(
      screen.getByRole('link', { name: 'CSS Layout' }),
    ).toBeInTheDocument()
    expect(
      screen.getByText('Showing 1 of 2 courses'),
    ).toBeInTheDocument()
  })

  it('explains when a search matches nothing', async () => {
    const user = userEvent.setup()
    renderApp()
    await screen.findByRole('link', {
      name: 'React Basics',
    })

    await user.type(
      screen.getByRole('searchbox', {
        name: 'Search courses',
      }),
      'zzz',
    )

    expect(
      screen.getByText('No courses match "zzz".'),
    ).toBeInTheDocument()
  })
})

describe('the add-course form', () => {
  it('adds a valid course to the catalog', async () => {
    const user = userEvent.setup()
    renderApp()
    await screen.findByRole('link', {
      name: 'React Basics',
    })

    await user.type(
      screen.getByRole('textbox', { name: 'Title' }),
      'GraphQL Intro',
    )
    await user.type(
      screen.getByRole('textbox', { name: 'Description' }),
      'Query your API precisely.',
    )
    await user.click(
      screen.getByRole('button', { name: 'Add course' }),
    )

    expect(
      screen.getByRole('link', { name: 'GraphQL Intro' }),
    ).toBeInTheDocument()
    expect(
      screen.getByText('Showing 3 of 3 courses'),
    ).toBeInTheDocument()
  })

  it('reports errors when fields are empty', async () => {
    const user = userEvent.setup()
    renderApp()
    await screen.findByRole('link', {
      name: 'React Basics',
    })

    await user.click(
      screen.getByRole('button', { name: 'Add course' }),
    )

    expect(
      screen.getByText('Give the course a title.'),
    ).toBeInTheDocument()
    expect(
      screen.getByText('Describe the course in a sentence.'),
    ).toBeInTheDocument()
    expect(
      screen.getByText('Showing 2 of 2 courses'),
    ).toBeInTheDocument()
  })
})

describe('favoriting a course', () => {
  it('marks a course when you press Favorite', async () => {
    const user = userEvent.setup()
    renderApp()
    await screen.findByRole('link', { name: 'CSS Layout' })

    await user.click(
      cardFor('CSS Layout').getByRole('button', {
        name: 'Favorite',
      }),
    )

    const card = cardFor('CSS Layout')
    expect(
      card.getByRole('button', {
        name: 'Favorite',
        pressed: true,
      }),
    ).toBeInTheDocument()
    expect(
      card.getByText('One of your favorites'),
    ).toBeInTheDocument()
  })
})

describe('the learning plan', () => {
  it('adds a course and advances its status', async () => {
    const user = userEvent.setup()
    renderApp()
    await screen.findByRole('link', { name: 'CSS Layout' })

    await user.click(
      cardFor('CSS Layout').getByRole('button', {
        name: 'Add to My Learning',
      }),
    )
    await user.click(
      screen.getByRole('link', { name: 'My Learning' }),
    )

    expect(screen.getByText('Planned')).toBeInTheDocument()

    await user.click(
      screen.getByRole('button', { name: 'Start course' }),
    )
    expect(
      screen.getByText('In Progress'),
    ).toBeInTheDocument()

    await user.click(
      screen.getByRole('button', {
        name: 'Mark completed',
      }),
    )
    expect(
      screen.getByText('Completed'),
    ).toBeInTheDocument()
  })
})

describe('course navigation', () => {
  it('opens a course from its catalog link', async () => {
    const user = userEvent.setup()
    renderApp()

    await user.click(
      await screen.findByRole('link', {
        name: 'React Basics',
      }),
    )

    expect(
      screen.getByRole('heading', {
        name: 'React Basics',
        level: 2,
      }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('link', {
        name: 'Back to the catalog',
      }),
    ).toBeInTheDocument()
  })
})

describe('persistence', () => {
  it('keeps favorites after a reload', async () => {
    const user = userEvent.setup()
    const view = renderApp()
    await screen.findByRole('link', { name: 'CSS Layout' })

    await user.click(
      cardFor('CSS Layout').getByRole('button', {
        name: 'Favorite',
      }),
    )
    view.unmount()

    renderApp()
    await screen.findByRole('link', { name: 'CSS Layout' })
    expect(
      cardFor('CSS Layout').getByRole('button', {
        name: 'Favorite',
        pressed: true,
      }),
    ).toBeInTheDocument()
  })
})

describe('removing a personal course', () => {
  it('drops a personal course from the catalog', async () => {
    const user = userEvent.setup()
    renderApp()
    await screen.findByRole('link', {
      name: 'React Basics',
    })

    await user.type(
      screen.getByRole('textbox', { name: 'Title' }),
      'Temp Course',
    )
    await user.type(
      screen.getByRole('textbox', { name: 'Description' }),
      'A throwaway entry.',
    )
    await user.click(
      screen.getByRole('button', { name: 'Add course' }),
    )
    await screen.findByRole('link', { name: 'Temp Course' })

    await user.click(
      cardFor('Temp Course').getByRole('button', {
        name: 'Remove from catalog',
      }),
    )

    expect(
      screen.queryByRole('link', { name: 'Temp Course' }),
    ).not.toBeInTheDocument()
    expect(
      screen.getByText('Showing 2 of 2 courses'),
    ).toBeInTheDocument()
  })
})
