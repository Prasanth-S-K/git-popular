import {Component} from 'react'
import Loader from 'react-loader-spinner'
import LanguageFilterItem from '../LanguageFilterItem'
import RepositoryItem from '../RepositoryItem'
import './index.css'

const apiStatusConstants = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  failure: 'FAILURE',
  loading: 'LOADING',
}

const languageFiltersData = [
  {id: 'ALL', language: 'All'},
  {id: 'JAVASCRIPT', language: 'Javascript'},
  {id: 'RUBY', language: 'Ruby'},
  {id: 'JAVA', language: 'Java'},
  {id: 'CSS', language: 'CSS'},
]

class GithubPopularRepos extends Component {
  state = {
    activeLanguageId: 'ALL',
    apiStatus: apiStatusConstants.initial,
    reposData: [],
  }

  componentDidMount() {
    this.getRepos()
  }

  getRepos = async () => {
    const {activeLanguageId} = this.state
    this.setState({apiStatus: apiStatusConstants.loading})

    const response = await fetch(
      `https://apis.ccbp.in/popular-repos?language=${activeLanguageId}`,
    )
    if (response.ok) {
      const data = await response.json()
      const updatedData = data.popular_repos.map(repo => ({
        id: repo.id,
        name: repo.name,
        issuesCount: repo.issues_count,
        forksCount: repo.forks_count,
        starsCount: repo.stars_count,
        avatarUrl: repo.avatar_url,
      }))
      this.setState({
        reposData: updatedData,
        apiStatus: apiStatusConstants.success,
      })
    } else {
      this.setState({apiStatus: apiStatusConstants.failure})
    }
  }

  updateLanguageFilter = id => {
    this.setState({activeLanguageId: id}, this.getRepos)
  }

  renderRepos = () => {
    const {reposData} = this.state
    return (
      <ul className="repos-list">
        {reposData.map(repo => (
          <RepositoryItem key={repo.id} repo={repo} />
        ))}
      </ul>
    )
  }

  renderLoader = () => (
    <div data-testid="loader" className="loader-container">
      <Loader type="ThreeDots" color="#0284c7" height={80} width={80} />
    </div>
  )

  renderFailure = () => (
    <div className="failure-container">
      <img
        src="https://assets.ccbp.in/frontend/react-js/api-failure-view.png"
        alt="failure view"
        className="failure-img"
      />
      <p>Something Went Wrong</p>
    </div>
  )

  renderResults = () => {
    const {apiStatus} = this.state

    switch (apiStatus) {
      case apiStatusConstants.success:
        return this.renderRepos()
      case apiStatusConstants.failure:
        return this.renderFailure()
      case apiStatusConstants.loading:
        return this.renderLoader()
      default:
        return null
    }
  }

  render() {
    const {activeLanguageId} = this.state

    return (
      <div className="app-container">
        <h1 className="main-heading">Popular</h1>
        <ul className="language-filter-list">
          {languageFiltersData.map(filter => (
            <LanguageFilterItem
              key={filter.id}
              filterDetails={filter}
              isActive={filter.id === activeLanguageId}
              updateLanguageFilter={this.updateLanguageFilter}
            />
          ))}
        </ul>
        {this.renderResults()}
      </div>
    )
  }
}

export default GithubPopularRepos
