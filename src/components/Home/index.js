import {Component} from 'react'
import Cookies from 'js-cookie'

import Loader from 'react-loader-spinner'

import {BiSearch} from 'react-icons/bi'
import {AiOutlineClose} from 'react-icons/ai'

import HomeVideoCard from '../HomeVideoCard'
import FailureView from '../FailureView'
import NavigationBar from '../NavigationBar'

import {
  AllVideosList,
  FailureLightContainer,
  FailureImage,
  FailureLightHeading,
  FailLightParagraph,
  RetryLightButton,
  HomeRightDarkContainer,
  HeaderTopDarkContainer,
  SearchLightContainer,
  SearchDarkIcon,
  SearchDarkInput,
  BannerContainer,
  HeaderDarkLogo,
  BannerParagraph,
  BannerLeft,
  BannerRight,
  BannerCloseButton,
  SwitchButton,
} from './styledComponents'
import NxtWatchContext from '../../context/NxtWatchContext'

const apiStatusConstants = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  failure: 'FAILURE',
  inProgress: 'IN_PROGRESS',
}

class Home extends Component {
  state = {
    apiStatus: apiStatusConstants.initial,
    allVideos: [],
    searchInput: '',
    bannerDisplay: false,
  }

  componentDidMount() {
    this.getAllVideos()
  }

  onChangeSearchInput = event => {
    this.setState({searchInput: event.target.value})
  }

  renderSuccessView = () => {
    const {allVideos, searchInput} = this.state
    const searchResults = allVideos.filter(eachItem =>
      eachItem.title.toLowerCase().includes(searchInput.toLowerCase()),
    )
    const noResults = searchResults.length === 0
    return (
      <>
        {noResults ? (
          this.renderNoResultsView()
        ) : (
          <AllVideosList>
            {searchResults.map(eachItem => (
              <HomeVideoCard key={eachItem.id} itemDetails={eachItem} />
            ))}
          </AllVideosList>
        )}
      </>
    )
  }

  onClickRetry = () => {
    this.setState({searchInput: ''}, this.getAllVideos)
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
      <RetryLightButton type="button" onClick={this.onClickRetry}>
        Retry
      </RetryLightButton>
    </FailureLightContainer>
  )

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
    const {searchInput} = this.state
    this.setState({apiStatus: apiStatusConstants.inProgress})

    const jwtToken = Cookies.get('jwt_token')
    const apiUrl = `https://apis.ccbp.in/videos/all?search=${searchInput}`
    const options = {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
    }
    const response = await fetch(apiUrl, options)
    if (response.ok) {
      const data = await response.json()
      const updatedData = data.videos.map(eachVideo => ({
        id: eachVideo.id,
        title: eachVideo.title,
        thumbnailUrl: eachVideo.thumbnail_url,
        viewCount: eachVideo.view_count,
        publishedAt: eachVideo.published_at,

        name: eachVideo.channel.name,
        profileImageUrl: eachVideo.channel.profile_image_url,
      }))
      this.setState({
        allVideos: updatedData,
        apiStatus: apiStatusConstants.success,
      })
    } else {
      this.setState({apiStatus: apiStatusConstants.failure})
    }
  }

  getSearchResults = () => {
    this.getAllVideos()
    this.setState({searchInput: ''})
  }

  onCloseBanner = () => {
    this.setState({bannerDisplay: true})
  }

  render() {
    const {bannerDisplay, searchInput} = this.state
    return (
      <NxtWatchContext.Consumer>
        {value => {
          const {isDark} = value
          const bgColor = isDark ? '#181818' : '#f9f9f9'
          const searchBorder = isDark ? '#f9f9f9' : '#181818'
          const color = isDark ? '#f9f9f9' : '#181818'
          const display = bannerDisplay === 'flex' ? 'flex' : 'none'
          return (
            <HeaderTopDarkContainer bgColor={bgColor} data-testid="home">
              <NavigationBar />
              <HomeRightDarkContainer bgColor={bgColor}>
                {!bannerDisplay ? (
                  <BannerContainer display={display} data-testid="banner">
                    <BannerLeft>
                      <HeaderDarkLogo
                        src="https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-light-theme-img.png"
                        alt="nxt watch logo"
                      />
                      <BannerParagraph color={color}>
                        Buy Nxt Watch Premium prepaid plans with <br />
                        UPI
                      </BannerParagraph>
                      <SwitchButton
                        bgColor={bgColor}
                        searchBorder={searchBorder}
                        type="button"
                      >
                        GET IT NOW
                      </SwitchButton>
                    </BannerLeft>
                    <BannerRight>
                      <BannerCloseButton
                        type="button"
                        data-testid="close"
                        onClick={this.onCloseBanner}
                      >
                        <AiOutlineClose size={25} />
                      </BannerCloseButton>
                    </BannerRight>
                  </BannerContainer>
                ) : (
                  ''
                )}

                <SearchLightContainer bgColor={bgColor}>
                  <SearchDarkInput
                    bgColor={bgColor}
                    type="search"
                    placeholder="Search"
                    searchBorder={searchBorder}
                    onChange={this.onChangeSearchInput}
                    value={searchInput}
                    onKeyPress={e => {
                      if (e.key === 'Enter') {
                        this.getSearchResults()
                      }
                    }}
                  />
                  <SearchDarkIcon
                    bgColor={bgColor}
                    data-testid="searchButton"
                    onClick={this.getSearchResults}
                    type="button"
                  >
                    <BiSearch color={searchBorder} />
                  </SearchDarkIcon>
                </SearchLightContainer>
                {this.renderAllListView()}
              </HomeRightDarkContainer>
            </HeaderTopDarkContainer>
          )
        }}
      </NxtWatchContext.Consumer>
    )
  }
}
export default Home
