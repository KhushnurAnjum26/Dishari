// The row at the top of a page: a short description on the left,
// and buttons on the right (passed in as children, if there are any).
function PageHeader({ description, children }) {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <p className="muted text-sm">{description}</p>
      {children && <div className="flex gap-3">{children}</div>}
    </div>
  )
}

export default PageHeader