import {Link} from 'react-router-dom'
import NxtWatchContext from '../../context/NxtWatchContext'

import {
  VideoCardImage,
  VideoCardAnother,
  TotalProfile,
  LastVideoCard,
  VideoCardDarkContainer,
  TitleDarkHeading,
  ViewDarkCount,
} from './styledComponents'

const GameVideoCard = props => {
  const {itemDetails} = props
  const {title, thumbnailUrl, viewCount, id} = itemDetails
  return (
    <NxtWatchContext.Consumer>
      {value => {
        const {isDark} = value
        const bgColor = isDark ? '#181818' : '#f9f9f9'
        const color = isDark ? '#f9f9f9' : '#1e293b'
        const viewColor = isDark ? '#ffffff' : '#475569'
        return (
          <VideoCardDarkContainer bgColor={bgColor}>
            <Link to={`/videos/${id}`}>
              <VideoCardImage src={thumbnailUrl} alt="video thumbnail" />
              <VideoCardAnother>
                <TotalProfile>
                  <TitleDarkHeading color={color}>{title}</TitleDarkHeading>

                  <LastVideoCard>
                    <ViewDarkCount viewColor={viewColor}>
                      {viewCount} Watching Worldwide
                    </ViewDarkCount>
                  </LastVideoCard>
                </TotalProfile>
              </VideoCardAnother>
            </Link>
          </VideoCardDarkContainer>
        )
      }}
    </NxtWatchContext.Consumer>
  )
}
export default GameVideoCard
