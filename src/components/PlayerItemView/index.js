import ReactPlayer from 'react-player'

import {AiOutlineLike, AiOutlineDislike} from 'react-icons/ai'

import {BiListPlus} from 'react-icons/bi'

import NxtWatchContext from '../../context/NxtWatchContext'
import {
  SuccessContainer,
  TitleHeading,
  LikedContainer,
  ViewsContainer,
  Views,
  SocialButtonsContainer,
  LikeButton,
  DislikeButton,
  LikeText,
  SaveButton,
  DislikeText,
  LastContainer,
  ProfileImage,
  First,
  Second,
  SaveText,
  Name,
} from './styledComponents'

const PlayerItemView = props => {
  const {itemDetails, isLiked, isDisliked, onClickDisLiked, onClickIsLiked} =
    props
  const {
    videoUrl,
    title,
    profileImageUrl,
    viewCount,
    subscriberCount,

    name,
    publishedAt,
    description,
  } = itemDetails

  const clickLiked = () => {
    onClickIsLiked()
  }

  const clickDisLiked = () => {
    onClickDisLiked()
  }

  return (
    <NxtWatchContext.Consumer>
      {value => {
        const {isDark, savedVideos, addVideo} = value
        const bgColor = isDark ? '#181818' : '#f9f9f9'
        const color = isDark ? '#f9f9f9' : '#1e293b'
        const viewColor = isDark ? '#ebebeb' : '#616e7c'
        let isSaved
        const index = savedVideos.findIndex(
          eachItem => eachItem.id === itemDetails.id,
        )
        if (index === -1) {
          isSaved = false
        } else {
          isSaved = true
        }

        const onClickSave = () => {
          addVideo({...itemDetails})
        }

        return (
          <SuccessContainer bgColor={bgColor}>
            <ReactPlayer
              url={videoUrl}
              controls
              width='100%'
              height='60%'
              margin='20px'
            />
            <TitleHeading color={color}>{title}</TitleHeading>
            <LikedContainer>
              <ViewsContainer>
                <Views viewColor={viewColor} key={viewCount}>
                  {viewCount} Views
                </Views>
                <Views viewColor={viewColor}>{publishedAt}</Views>
              </ViewsContainer>
              <SocialButtonsContainer>
                <LikeButton
                  type='button'
                  onClick={clickLiked}
                  isActive={isLiked}
                >
                  <AiOutlineLike size={20} />
                  Like
                </LikeButton>
                <DislikeButton
                  type='button'
                  onClick={clickDisLiked}
                  isActive={isDisliked}
                >
                  <AiOutlineDislike size={20} />
                  Dislike
                </DislikeButton>
                <SaveButton
                  type='button'
                  color={isSaved ? '#2563eb' : '#64748b'}
                  onClick={onClickSave}
                >
                  <BiListPlus
                    size={20}
                    color={isSaved ? '#2563eb' : '#64748b'}
                  />

                  <SaveText color={isSaved ? '#2563eb' : '#64748b'}>
                    {isSaved ? 'Saved' : 'Save'}
                  </SaveText>
                </SaveButton>
              </SocialButtonsContainer>
            </LikedContainer>
            <LastContainer>
              <ProfileImage src={profileImageUrl} alt='channel logo' />
              <First>
                <Second>
                  <Name color={color}>{name}</Name>
                  <Name color={color}>{subscriberCount} Subscribers</Name>
                </Second>
                <Second>
                  <Name color={color}>{description}</Name>
                </Second>
              </First>
            </LastContainer>
          </SuccessContainer>
        )
      }}
    </NxtWatchContext.Consumer>
  )
}
export default PlayerItemView
