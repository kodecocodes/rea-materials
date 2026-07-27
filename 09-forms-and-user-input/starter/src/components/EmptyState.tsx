type EmptyStateProps = {
  message: string
}

function EmptyState({ message }: EmptyStateProps) {
  return <p className="empty-note">{message}</p>
}

export default EmptyState
