import {Component} from 'react'

import Cookies from 'js-cookie'
import Loader from 'react-loader-spinner'

import PlayerItemView from '../PlayerItemView'

import FailureView from '../FailureView'

import NavigationBar from '../NavigationBar'
import NxtWatchContext from '../../context/NxtWatchContext'

import {VideoItemContainer, VideoAnother} from './styledComponents'

const apiStatusConstants = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  failure: 'FAILURE',
  inProgress: 'IN_PROGRESS',
}

class VideoItemDetails extends Component {
  state = {
    apiStatus: apiStatusConstants.initial,
    itemDetails: {},
    isLiked: false,
    isDisliked: false,
    isSaved: false,
  }

  componentDidMount() {
    this.getVideoResult()
  }

  onClickIsLiked = () => {
    this.setState(prevState => ({
      isLiked: true,
      isDisliked: false,
    }))
  }

  onClickDisLiked = () => {
    this.setState(prevState => ({
      isDisliked: true,
      isLiked: false,
    }))
  }

  getVideoResult = async () => {
    this.setState({apiStatus: apiStatusConstants.inProgress})

    const jwtToken = Cookies.get('jwt_token')
    const {match} = this.props
    const {params} = match
    const {id} = params
    const apiUrl = `https://apis.ccbp.in/videos/${id}`
    const options = {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
    }
    const response = await fetch(apiUrl, options)
    const data = await response.json()
    if (response.ok) {
      const fetchedData = {
        id: data.video_details.id,
        title: data.video_details.title,
        videoUrl: data.video_details.video_url,
        thumbnailUrl: data.video_details.thumbnail_url,
        name: data.video_details.channel.name,
        profileImageUrl: data.video_details.channel.profile_image_url,
        subscriberCount: data.video_details.channel.subscriber_count,
        viewCount: data.video_details.view_count,
        publishedAt: data.video_details.published_at,
        description: data.video_details.description,
      }
      this.setState({
        itemDetails: fetchedData,
        apiStatus: apiStatusConstants.success,
      })
    } else {
      this.setState({apiStatus: apiStatusConstants.failure})
    }
  }

  saveVideos = () => {
    this.setState(prevState => ({isSaved: !prevState.isSaved}))
  }

  renderSuccessView = () => {
    const {itemDetails, isLiked, isDisliked, isSaved} = this.state
    return (
      <PlayerItemView
        itemDetails={itemDetails}
        isLiked={isLiked}
        isDisliked={isDisliked}
        onClickDisLiked={this.onClickDisLiked}
        onClickIsLiked={this.onClickIsLiked}
        isSaved={isSaved}
        saveVideos={this.saveVideos}
      />
    )
  }

  onClickRetry = () => {
    this.getVideoResult()
  }

  renderFailureView = () => <FailureView onClickRetry={this.onClickRetry} />

  renderLoaderView = () => (
    <div className="loader-container" data-testid="loader">
      <Loader type="ThreeDots" color="#ffffff" height="50" width="50" />
    </div>
  )

  renderAllView = () => {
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

  render() {
    return (
      <NxtWatchContext.Consumer>
        {value => {
          const {isDark} = value
          const bgColor = isDark ? '#0f0f0f' : '#f9f9f9'
          return (
            <VideoItemContainer
              bgColor={bgColor}
              data-testid="videoItemDetails"
            >
              <VideoAnother bgColor={bgColor}>
                <NavigationBar />
                {this.renderAllView()}
              </VideoAnother>
            </VideoItemContainer>
          )
        }}
      </NxtWatchContext.Consumer>
    )
  }
}
export default VideoItemDetails
