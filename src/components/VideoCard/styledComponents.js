import styled from 'styled-components'

export const TrendingVideoCardDarkContainer = styled.li`
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: flex-start;
  height: 250px;

  width: 100%;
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

export const ChannelDarkName = styled.p`
  font-family: 'Roboto';
  font-size: 13px;
  font-weight: 500;
  color: ${props => props.color};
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

export const PublishedDark = styled.p`
  font-family: 'Roboto';
  font-size: 10px;

  color: ${props => props.viewColor};
`
export const ChannelDarkImage = styled.img`
  height: 35px;
  width: 35px;
  margin: 10px;
  border-radius: 50%;
  background-color: #ffffff;
`