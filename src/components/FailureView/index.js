import NxtWatchContext from '../../context/NxtWatchContext'
import {
  FailureDarkContainer,
  FailureImage,
  FailureDarkHeading,
  FailDarkParagraph,
  RetryDarkButton,
} from './styledComponents'

const FailureView = props => {
  const {onClickRetry} = props
  const retryButton = () => {
    onClickRetry()
  }
  return (
    <NxtWatchContext.Consumer>
      {value => {
        const {isDark} = value
        const bgColor = isDark ? '#181818' : '#f1f1f1'
        const color = isDark ? '#f1f1f1' : '#181818'
        const buttonBgColor = isDark ? '#00306e' : '#4f46e5'
        return (
          <FailureDarkContainer bgColor={bgColor}>
            <FailureImage
              src={
                isDark
                  ? 'https://assets.ccbp.in/frontend/react-js/nxt-watch-failure-view-dark-theme-img.png'
                  : 'https://assets.ccbp.in/frontend/react-js/nxt-watch-failure-view-light-theme-img.png'
              }
              alt="failure view"
            />
            <FailureDarkHeading color={color}>
              Oops! Something Went Wrong
            </FailureDarkHeading>
            <FailDarkParagraph color={color}>
              We are having some trouble to complete your request.Please try
              again.
            </FailDarkParagraph>
            <RetryDarkButton
              type="button"
              buttonBgColor={buttonBgColor}
              onClick={retryButton}
            >
              Retry
            </RetryDarkButton>
          </FailureDarkContainer>
        )
      }}
    </NxtWatchContext.Consumer>
  )
}
export default FailureView
