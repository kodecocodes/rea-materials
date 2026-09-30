type SectionHeadingProps = {
  title: string
  subtitle?: string
}

function SectionHeading({ title, subtitle }: SectionHeadingProps) {
  let subtitleElement = null
  if (subtitle !== undefined) {
    subtitleElement = <p>{subtitle}</p>
  }

  return (
    <>
      <h2>{title}</h2>
      {subtitleElement}
    </>
  )
}

export default SectionHeading
