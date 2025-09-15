import {Link} from 'react-router-dom'
import {formatDistanceToNow} from 'date-fns'

import NxtWatchContext from '../../context/NxtWatchContext'

import {
  VideoCardImage,
  VideoCardAnother,
  TotalProfile,
  LastVideoCard,
  TrendingVideoCardDarkContainer,
  TitleDarkHeading,
  ChannelDarkName,
  ViewDarkCount,
  PublishedDark,
  ChannelDarkImage,
} from './styledComponents'

const VideoCard = props => {
  const {videoDetails} = props
  const {
    title,
    thumbnailUrl,
    viewCount,
    publishedAt,
    profileImageUrl,
    name,
    id,
  } = videoDetails
  const parsedDate = new Date(publishedAt)
  const publishedDate = formatDistanceToNow(parsedDate)

  return (
    <NxtWatchContext.Consumer>
      {value => {
        const {isDark} = value
        const bgColor = isDark ? '#181818' : '#f9f9f9'
        const color = isDark ? '#f9f9f9' : '#1e293b'
        const viewColor = isDark ? '#ffffff' : '#475569'
        return (
          <Link to={`/videos/${id}`}>
            <TrendingVideoCardDarkContainer bgColor={bgColor}>
              <VideoCardImage src={thumbnailUrl} alt="video thumbnail" />
              <VideoCardAnother>
                <ChannelDarkImage src={profileImageUrl} alt="channel logo" />
                <TotalProfile>
                  <TitleDarkHeading color={color}>{title}</TitleDarkHeading>
                  <ChannelDarkName color={color}>{name}</ChannelDarkName>
                  <LastVideoCard>
                    <ViewDarkCount viewColor={viewColor}>
                      {viewCount}
                    </ViewDarkCount>
                    <PublishedDark viewColor={viewColor}>
                      {publishedDate} ago
                    </PublishedDark>
                  </LastVideoCard>
                </TotalProfile>
              </VideoCardAnother>
            </TrendingVideoCardDarkContainer>
          </Link>
        )
      }}
    </NxtWatchContext.Consumer>
  )
}
export default VideoCard
