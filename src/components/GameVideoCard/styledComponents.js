import styled from 'styled-components'

export const VideoCardDarkContainer = styled.li`
  display: flex;
  flex-direction: column;
  justify-content: flex-start;

  height: 200px;
  width: 25%;
  background-color: ${props => props.bgColor};
  margin: 5px;
`
export const VideoCardImage = styled.img`
  height: 100px;
  width: 100%;
  margin-bottom: 5px;
`
export const VideoCardAnother = styled.div`
  display: flex;
  flex-direction: row;
  background-color: transparent;
`
export const TotalProfile = styled.div`
  display: flex;
  flex-direction: column;
  margin: 5px;
  background-color: transparent;
`

export const TitleDarkHeading = styled.p`
  font-family: 'Roboto';
  font-size: 13px;
  font-weight: 500;
  color: ${props => props.color};
`
export const ChannelLightName = styled.p`
  font-family: 'Roboto';
  font-size: 13px;
  font-weight: 500;
  color: #475569;
`
export const ChannelDarkName = styled.p`
  font-family: 'Roboto';
  font-size: 13px;
  font-weight: 500;
  color: #ffffff;
`
export const LastVideoCard = styled.div`
  display: flex;
  flex-direction: row;
  margin: 5px;
`

export const ViewDarkCount = styled.p`
  font-family: 'Roboto';
  font-size: 10px;
  margin-right: 20px;
  color: ${props => props.viewColor};
`
export const PublishedLight = styled.p`
  font-family: 'Roboto';
  font-size: 10px;

  color: #475569;
`
export const PublishedDark = styled.p`
  font-family: 'Roboto';
  font-size: 10px;

  color: #ffffff;
`
export const ChannelDarkImage = styled.img`
  height: 35px;
  width: 35px;
  margin: 10px;
  background-color: #ffffff;
`
export const ChannelLightImage = styled.img`
  height: 35px;
  width: 35px;
  margin: 10px;
`