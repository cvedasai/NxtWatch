import NxtWatchContext from '../../context/NxtWatchContext'
import {
  NotFoundLightContainer,
  NotFoundLightImage,
  NotFoundDarkHeading,
  NotFoundDarkParagraph,
} from './styledComponents'

const NotFound = () => (
  <NxtWatchContext.Consumer>
    {value => {
      const {isDark} = value

      const bgColor = isDark ? '#181818' : '#f9f9f9'
      const color = isDark ? '#f9f9f9' : '#1e293b'
      return (
        <NotFoundLightContainer bgColor={bgColor}>
          <NotFoundLightImage
            src={
              isDark
                ? 'https://assets.ccbp.in/frontend/react-js/nxt-watch-not-found-dark-theme-img.png'
                : 'https://assets.ccbp.in/frontend/react-js/nxt-watch-not-found-light-theme-img.png'
            }
            alt="not found"
          />
          <NotFoundDarkHeading color={color}>
            Page Not Found
          </NotFoundDarkHeading>
          <NotFoundDarkParagraph color={color}>
            we are sorry, the page you requested could not be found.
          </NotFoundDarkParagraph>
        </NotFoundLightContainer>
      )
    }}
  </NxtWatchContext.Consumer>
)

export default NotFound
