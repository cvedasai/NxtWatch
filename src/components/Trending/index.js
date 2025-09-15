import {Component} from 'react'
import Cookies from 'js-cookie'

import Loader from 'react-loader-spinner'
import {FaFire} from 'react-icons/fa'

import TrendingVideoCard from '../TrendingVideoCard'
import FailureView from '../FailureView'
import NxtWatchContext from '../../context/NxtWatchContext'
import {
  TrendingVideosList,
  FailureLightContainer,
  FailureImage,
  FailureLightHeading,
  FailLightParagraph,
  RetryLightButton,
  CategoryDarkItem,
  NavListItemDark,
  HeaderTopDarkContainer,
  HomeRightDarkContainer,
} from './styledComponents'
import NavigationBar from '../NavigationBar'

const apiStatusConstants = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  failure: 'FAILURE',
  inProgress: 'IN_PROGRESS',
}

class Trending extends Component {
  state = {
    apiStatus: apiStatusConstants.initial,
    trendingVideos: [],
  }

  componentDidMount() {
    this.getAllVideos()
  }

  renderSuccessView = () => {
    const {trendingVideos} = this.state
    return (
      <TrendingVideosList>
        {trendingVideos.map(eachItem => (
          <TrendingVideoCard key={eachItem.id} itemDetails={eachItem} />
        ))}
      </TrendingVideosList>
    )
  }

  renderNoResultsView = () => (
    <FailureLightContainer>
      <FailureImage
        src="https://assets.ccbp.in/frontend/react-js/nxt-watch-no-search-results-img.png"
        alt="no videos"
      />
      <FailureLightHeading>No search results found</FailureLightHeading>
      <FailLightParagraph>
        Try different key words or remove search filter
      </FailLightParagraph>
      <RetryLightButton type="button">Retry</RetryLightButton>
    </FailureLightContainer>
  )

  onClickRetry = () => {
    this.getAllVideos()
  }

  renderFailureView = () => <FailureView onClickRetry={this.onClickRetry} />

  renderLoaderView = () => (
    <div className="loader-container" data-testid="loader">
      <Loader type="ThreeDots" color="#ffffff" height="50" width="50" />
    </div>
  )

  renderAllListView = () => {
    const {apiStatus} = this.state
    switch (apiStatus) {
      case apiStatusConstants.success:
        return this.renderSuccessView()
      case apiStatusConstants.failure:
        return this.renderFailureView()
      case apiStatusConstants.inProgress:
        return this.renderLoaderView()
      default:
        return null
    }
  }

  getAllVideos = async () => {
    this.setState({apiStatus: apiStatusConstants.inProgress})

    const jwtToken = Cookies.get('jwt_token')
    const apiUrl = 'https://apis.ccbp.in/videos/trending'
    const options = {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
    }
    const response = await fetch(apiUrl, options)
    if (response.ok) {
      console.log(response)
      const data = await response.json()
      const updatedData = data.videos.map(eachVideo => ({
        id: eachVideo.id,
        title: eachVideo.title,
        thumbnailUrl: eachVideo.thumbnail_url,
        viewCount: eachVideo.view_count,
        publishedAt: eachVideo.published_at,
        channel: {
          name: eachVideo.channel.name,
          profileImageUrl: eachVideo.channel.profile_image_url,
        },
      }))
      this.setState({
        trendingVideos: updatedData,
        apiStatus: apiStatusConstants.success,
      })
    } else {
      this.setState({apiStatus: apiStatusConstants.failure})
    }
  }

  render() {
    return (
      <NxtWatchContext.Consumer>
        {value => {
          const {isDark, activeTab} = value
          const bgColor = isDark ? '#0f0f0f' : '#f9f9f9'
          const navBg = isDark ? '#212121' : '#f9f9f9'

          const categoryColor = isDark ? '#f9f9f9' : '#181818'
          return (
            <HeaderTopDarkContainer bgColor={bgColor} data-testid="trending">
              <NavigationBar />
              <HomeRightDarkContainer bgColor={bgColor}>
                <NavListItemDark navBg={navBg}>
                  <FaFire
                    color={activeTab === 'Trending' ? '#ff0000' : '#909090'}
                  />
                  <CategoryDarkItem categoryColor={categoryColor}>
                    Trending
                  </CategoryDarkItem>
                </NavListItemDark>
                {this.renderAllListView()}
              </HomeRightDarkContainer>
            </HeaderTopDarkContainer>
          )
        }}
      </NxtWatchContext.Consumer>
    )
  }
}
export default Trending
