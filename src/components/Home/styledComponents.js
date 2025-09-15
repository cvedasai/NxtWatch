import styled from 'styled-components'

export const AllVideosList = styled.ul`
  display: flex;
  flex-direction: row;
  justify-content: center;
  align-items: center;
  flex-wrap: wrap;
  margin: 10px;
  background-color: transparent;
`
export const FailureLightContainer = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  height: 90%;
  width: 69%;
  background-color: #f9f9f9;
  margin: 5px;
`
export const FailureDarkContainer = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  height: 90%;
  width: 69%;
  background-color: #181818;
  margin: 5px;
`
export const FailureImage = styled.img`
  height: 200px;
  width: 200px;
  margin: 10px;
`
export const FailureLightHeading = styled.h1`
  font-family: 'Roboto';
  font-size: 25px;
  font-weight: 550;
  color: #181818;
  margin: 5px;
`
export const FailureDarkHeading = styled.h1`
  font-family: 'Roboto';
  font-size: 25px;
  font-weight: 550;
  color: #f9f9f9;
  margin: 5px;
`
export const FailLightParagraph = styled.p`
  font-family: 'Roboto';
  font-size: 15px;
  text-align: center;
  color: #181818;
  margin: 5px;
`
export const FailDarkParagraph = styled.p`
  font-family: 'Roboto';
  font-size: 15px;
  text-align: center;
  color: #f9f9f9;
  margin: 5px;
`
export const RetryLightButton = styled.button`
  height: 30px;
  width: 100px;
  background-color: #4f46e5;
  border: none;
  border-radius: 5px;
  font-size: 13px;
  color: #f9f9f9;
`
export const RetryDarkButton = styled.button`
  height: 30px;
  width: 100px;
  background-color: #00306e;
  border: none;
  border-radius: 5px;
  font-size: 13px;
  color: #ebebeb;
`
export const SearchLightContainer = styled.div`
  display: flex;
  flex-direction: row;
  margin: 20px;
  background-color: ${props => props.bgColor};
`
export const SearchLightInput = styled.input`
  height: 35px;
  width: 80%;
  background-color: #ffffff;
  border: 0.5px solid #616e7c;
  border-radius: 5px;
`
export const SearchDarkInput = styled.input`
  height: 35px;
  width: 80%;
  background-color: ${props => props.bgColor};
  border: 0.5px solid ${props => props.searchBorder};
  border-radius: 5px;
`

export const SearchDarkIcon = styled.button`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  color: ${props => props.color};
  background-color: ${props => props.bgColor};
  font-size: 20px;
  border: none;
`
export const HomeRightDarkContainer = styled.div`
  display: flex;
  flex-direction: column;
  height: auto;
  width: 69%;
  background-color: ${props => props.bgColor};
  margin: 5px;
`
export const HomeRightLightContainer = styled.div`
  display: flex;
  flex-direction: column;
  height: auto;
  width: 69%;
  background-color: #f9f9f9;
  margin: 5px;
`
export const HeaderTopDarkContainer = styled.div`
  display: flex;
  flex-direction: row;
  background-color: ${props => props.bgColor};
  height: auto;
`
export const BannerContainer = styled.div`
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  height: 150px;
  width: 80%;
  padding: 40px;
  background-image: url('https://assets.ccbp.in/frontend/react-js/nxt-watch-banner-bg.png');
  background-size: cover;
`
export const BannerLeft = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: flex-start;

  width: 40%;
  margin: 10px;
`
export const BannerRight = styled.div`
  display: flex;
  flex-direction: row;
  justify-content: flex-end;

  width: 35%;
  margin: 10px;
`
export const HeaderDarkLogo = styled.img`
  height: 35px;
  width: 110px;
`
export const BannerParagraph = styled.p`
  font-family: 'Roboto';
  font-size: 20px;
  color: ${props => props.color};
  margin: 10px;
`
export const BannerCloseButton = styled.button`
  height: 25px;
  width: 25px;
  background-color: transparent;
  border: none;
`
export const SwitchButton = styled.button`
  height: 35px;
  width: 120px;
  border: 1px solid ${props => props.searchBorder};
  color: ${props => props.color};
  background-color: ${props => props.bgColor};
`