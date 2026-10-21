export function formatDate(value) {
  if (!value) return ''
  const [year, month, day] = value.split('-')
  if (!year || !month || !day) return value
  return `${year} 年 ${Number(month)} 月 ${Number(day)} 日`
}

export function formatNumber(value) {
  return new Intl.NumberFormat('en-US').format(value)
}

export function formatType(value) {
  return value === 'reading' ? '读后感' : '日常'
}

