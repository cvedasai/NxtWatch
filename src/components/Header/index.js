import {Link, withRouter} from 'react-router-dom'

import Popup from 'reactjs-popup'

import {IoSunnyOutline} from 'react-icons/io5'

import Cookies from 'js-cookie'

import NxtWatchContext from '../../context/NxtWatchContext'
import {
  HeaderTotalContainer,
  HeaderDarkContainer,
  HeaderDarkLogo,
  LogoutDarkButton,
  HeaderList,
  HeaderListItem,
  ProfileImage,
  ChangeButton,
  ModalQuest,
  ModalContainer,
  ButtonsContainer,
  CloseButton,
} from './styledComponents'

const Header = props => (
  <NxtWatchContext.Consumer>
    {value => {
      const {isDark, changeLightToDark} = value
      const bgColor = isDark ? '#181818' : '#f9f9f9'
      const color = isDark ? '#f9f9f9' : '#181818'
      const buttonColor = isDark ? '#f9f9f9' : '#4f46e5'
      const changeBackground = () => {
        changeLightToDark()
      }

      const onClickLogout = () => {
        const {history} = props
        Cookies.remove('jwt_token')
        history.replace('/login')
      }

      return (
        <>
          <HeaderTotalContainer>
            <HeaderDarkContainer bgColor={bgColor}>
              <Link to="/">
                <HeaderDarkLogo
                  src={
                    isDark
                      ? 'https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-dark-theme-img.png'
                      : 'https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-light-theme-img.png'
                  }
                  alt="website logo"
                />
              </Link>

              <HeaderList>
                <HeaderListItem>
                  <ChangeButton
                    type="button"
                    onClick={changeBackground}
                    data-testid="theme"
                  >
                    <IoSunnyOutline />
                  </ChangeButton>
                </HeaderListItem>
                <HeaderListItem>
                  <ProfileImage
                    src="https://assets.ccbp.in/frontend/react-js/nxt-watch-profile-img.png"
                    alt="profile"
                  />
                </HeaderListItem>
                <HeaderListItem>
                  <Popup
                    modal
                    trigger={
                      <LogoutDarkButton
                        bgColor={bgColor}
                        buttonColor={buttonColor}
                        type="button"
                        onClick={onClickLogout}
                      >
                        Logout
                      </LogoutDarkButton>
                    }
                  >
                    {close => (
                      <ModalContainer bgColor={bgColor}>
                        <ModalQuest color={color}>
                          Are you sure, you want to logout?
                        </ModalQuest>
                        <ButtonsContainer>
                          <CloseButton
                            type="button"
                            buttonColor={buttonColor}
                            bgColor={bgColor}
                            color={color}
                            onClick={() => close()}
                            data-testid="close"
                          >
                            Cancel
                          </CloseButton>
                          <LogoutDarkButton
                            bgColor={bgColor}
                            buttonColor={buttonColor}
                            type="button"
                            onClick={onClickLogout}
                          >
                            Confirm
                          </LogoutDarkButton>
                        </ButtonsContainer>
                      </ModalContainer>
                    )}
                  </Popup>
                </HeaderListItem>
              </HeaderList>
            </HeaderDarkContainer>
          </HeaderTotalContainer>
        </>
      )
    }}
  </NxtWatchContext.Consumer>
)
export default withRouter(Header)
