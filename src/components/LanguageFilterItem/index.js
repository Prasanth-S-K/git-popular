import './index.css'

const LanguageFilterItem = props => {
  const {filterDetails, isActive, updateLanguageFilter} = props
  const {id, language} = filterDetails

  const onClickFilter = () => updateLanguageFilter(id)

  const activeClass = isActive ? 'active-filter' : ''

  return (
    <li>
      <button
        type="button"
        className={`filter-btn ${activeClass}`}
        onClick={onClickFilter}
      >
        {language}
      </button>
    </li>
  )
}

export default LanguageFilterItem
