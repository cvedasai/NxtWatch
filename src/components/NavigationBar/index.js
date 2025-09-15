import {Component} from 'react'

import {Link} from 'react-router-dom'
import {TiHome} from 'react-icons/ti'

import {SiYoutubegaming} from 'react-icons/si'
import {FaSave, FaFire} from 'react-icons/fa'

import {
  NavDarkContainer,
  NavTop,
  NavListItem,
  CategoryDark,
  NavBottom,
  ContactUsDark,
  SocialMediaIcons,
  EnrollDark,
  Icon,
} from './styledComponents'

import NxtWatchContext from '../../context/NxtWatchContext'

class NavigationBar extends Component {
  render() {
    return (
      <NxtWatchContext.Consumer>
        {value => {
          const {isDark, activeTab, changeTab} = value
          const bgColor = isDark ? '#231f20' : '#f1f5f9'
          const color = isDark ? '#475569' : '#cbd5e1'
          const activeTagBg = isDark ? '#475569' : '#cbd5e1'

          const onClickHome = () => {
            changeTab('Home')
          }

          const onClickTrending = () => {
            changeTab('Trending')
          }

          const onClickGaming = () => {
            changeTab('gaming')
          }

          const onClickSavedVideos = () => {
            changeTab('SavedVideos')
          }

          return (
            <NavDarkContainer bgColor={bgColor}>
              <NavTop>
                <Link to="/">
                  <NavListItem
                    key="home"
                    bgColor={activeTab === 'Home' ? activeTagBg : 'none'}
                    onClick={onClickHome}
                  >
                    <TiHome
                      color={activeTab === 'Home' ? '#ff0000' : '#909090'}
                    />

                    <CategoryDark>Home</CategoryDark>
                  </NavListItem>
                </Link>
                <Link to="/trending">
                  <NavListItem
                    key="trending"
                    bgColor={activeTab === 'Trending' ? activeTagBg : 'none'}
                    onClick={onClickTrending}
                  >
                    <FaFire
                      color={activeTab === 'Trending' ? '#ff0000' : '#909090'}
                    />
                    <CategoryDark color={color}>Trending</CategoryDark>
                  </NavListItem>
                </Link>
                <Link to="/gaming">
                  <NavListItem
                    key="gaming"
                    bgColor={activeTab === 'Gaming' ? activeTagBg : 'none'}
                    onClick={onClickGaming}
                  >
                    <SiYoutubegaming
                      color={activeTab === 'Gaming' ? '#ff0000' : '#909090'}
                    />
                    <CategoryDark>Gaming</CategoryDark>
                  </NavListItem>
                </Link>
                <Link to="/saved-videos">
                  <NavListItem
                    key="savedVideos"
                    bgColor={activeTab === 'SavedVideos' ? activeTagBg : 'none'}
                    onClick={onClickSavedVideos}
                  >
                    <FaSave
                      color={
                        activeTab === 'SavedVideos' ? '#ff0000' : '#909090'
                      }
                    />
                    <CategoryDark>Saved Videos</CategoryDark>
                  </NavListItem>
                </Link>
              </NavTop>
              <NavBottom>
                <ContactUsDark color={color}>CONTACT US</ContactUsDark>
                <SocialMediaIcons>
                  <Icon
                    src="https://assets.ccbp.in/frontend/react-js/nxt-watch-facebook-logo-img.png"
                    alt="facebook logo"
                  />
                  <Icon
                    src="https://assets.ccbp.in/frontend/react-js/nxt-watch-twitter-logo-img.png"
                    alt="twitter logo"
                  />
                  <Icon
                    src="https://assets.ccbp.in/frontend/react-js/nxt-watch-linked-in-logo-img.png"
                    alt="linked in logo"
                  />
                </SocialMediaIcons>
                <EnrollDark color={color}>
                  Enjoy! Now to see your channels and recommendations!
                </EnrollDark>
              </NavBottom>
            </NavDarkContainer>
          )
        }}
      </NxtWatchContext.Consumer>
    )
  }
}
export default NavigationBar
