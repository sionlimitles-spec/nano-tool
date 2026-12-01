export function filterTools(tools, query = '', category = 'all') {
  const needle = query.trim().toLocaleLowerCase('id-ID')
  return tools.filter((tool) => {
    const inCategory = category === 'all' || tool.category === category
    if (!inCategory) return false
    if (!needle) return true
    return `${tool.title} ${tool.description} ${tool.category}`
      .toLocaleLowerCase('id-ID')
      .includes(needle)
  })
}
