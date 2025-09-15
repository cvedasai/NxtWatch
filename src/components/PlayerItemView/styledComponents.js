import styled from 'styled-components'

export const SuccessContainer = styled.div`
  display: flex;
  flex-direction: column;
  width: 69%;
  margin: 10px;
  background-color: ${props => props.bgColor};
`

export const TitleHeading = styled.p`
  font-family: 'Roboto';
  font-size: 18px;
  font-weight: 500;
  color: ${props => props.color};
`
export const LikedContainer = styled.div`
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  margin: 5px;
  border-bottom: 1px solid ${props => props.color};
`
export const ViewsContainer = styled.div`
  display: flex;
  flex-direction: row;
`
export const Views = styled.p`
  font-family: 'Roboto';
  font-size: 12px;

  color: ${props => props.viewColor};
`
export const SocialButtonsContainer = styled.div`
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  margin-right: 20px;
`
export const LikeButton = styled.button`
  display: flex;
  flex-direction: row;
  background-color: transparent;
  border: none;
  font-size:15px;
  margin-right: 10px;
  color: ${props => (props.isActive ? '#2563eb' : '#64748b')};
`
export const DislikeButton = styled.button`
  display: flex;
  flex-direction: row;
  background-color: transparent;
  border: none;
  margin-right: 10px;
  color: ${props => (props.isActive ? '#2563eb' : '#64748b')};
`
export const SaveButton = styled.button`
  display: flex;
  flex-direction: row;
  background-color: transparent;
  border: none;
  margin-right: 10px;
  color:${props => props.color};
`
export const LikeText = styled.span`
  font-family: 'Roboto';
  font-size: 12px;
  color: ${props => (props.isActive ? '#2563eb' : '#64748b')};
  margin-left: 5px;
  font-family: 'Roboto';
  font-size: 14px;
  font-weight: ${props => (props.isActive ? 'bold' : 'normal')};
`
export const SaveText = styled.span`
  font-family: 'Roboto';
  font-size: 12px;

  color: ${props => props.color};
`
export const DislikeText = styled.span`
 color: ${props => (props.isActive ? '#2563eb' : '#64748b')};
  margin-left: 5px;
  font-family: 'Roboto';
  font-size: 14px;
  font-weight: ${props => (props.isActive ? 'bold' : 'normal')};
`
export const LastContainer = styled.div`
  display: flex;
  flex-direction: row;
`
export const ProfileImage = styled.img`
  height: 35px;
  width: 35px;
  margin-right: 20px;
`
export const First = styled.div`
  display: flex;
  flex-direction: column;
`
export const Second = styled.div`
  display: flex;
  flex-direction: column;
  margin-bottom: 20px;
`
export const Name = styled.p`
  font-family: 'Roboto';
  font-size: 15px;
  color: ${props => props.color};
`
