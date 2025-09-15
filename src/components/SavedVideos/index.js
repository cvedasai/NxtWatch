import {CgPlayListAdd} from 'react-icons/cg'
import NxtWatchContext from '../../context/NxtWatchContext'

import NavigationBar from '../NavigationBar'

import VideoCard from '../VideoCard'
import {
  CategoryDarkItem,
  NavListItemDark,
  HeaderTopDarkContainer,
  HomeRightDarkContainer,
  FailureDarkContainer,
  FailureImage,
  FailureDarkHeading,
  FailDarkParagraph,
  TrendingVideosList,
} from './styledComponents'

const SavedVideos = () => (
  <NxtWatchContext.Consumer>
    {value => {
      const {isDark, activeTab, savedVideos} = value
      const bgColor = isDark ? '#0f0f0f ' : '#f9f9f9'
      const color = isDark ? '#f1f1f1' : '#181818'
      const navBg = isDark ? '#212121' : '#f9f9f9'

      const categoryColor = isDark ? '#f9f9f9' : '#181818'
      return (
        <HeaderTopDarkContainer bgColor={bgColor} data-testid="savedVideos">
          <NavigationBar />
          {savedVideos.length === 0 ? (
            <FailureDarkContainer bgColor={bgColor}>
              <FailureImage
                src="https://assets.ccbp.in/frontend/react-js/nxt-watch-no-saved-videos-img.png"
                alt="no saved videos"
              />
              <FailureDarkHeading color={color}>
                No Saved Videos Found
              </FailureDarkHeading>
              <FailDarkParagraph color={color}>
                You can save your videos while watching them
              </FailDarkParagraph>
            </FailureDarkContainer>
          ) : (
            <HomeRightDarkContainer bgColor={bgColor}>
              <NavListItemDark navBg={navBg}>
                <CgPlayListAdd
                  color={activeTab === 'SavedVideos' ? '#ff0000' : '#909090'}
                />
                <CategoryDarkItem categoryColor={categoryColor}>
                  Saved Videos
                </CategoryDarkItem>
              </NavListItemDark>
              <TrendingVideosList>
                {savedVideos.map(eachVideo => (
                  <VideoCard key={eachVideo.id} videoDetails={eachVideo} />
                ))}
              </TrendingVideosList>
            </HomeRightDarkContainer>
          )}
        </HeaderTopDarkContainer>
      )
    }}
  </NxtWatchContext.Consumer>
)
export default SavedVideos
