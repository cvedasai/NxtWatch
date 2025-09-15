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
  margin-bottom: 20px;
  background-color: transparent;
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
  background-color: #181818;
  border: 0.5px solid #ffffff;
  border-radius: 5px;
`
export const SearchLightIcon = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  background-color: #616e7c;
  font-size: 20px;
`
export const SearchDarkIcon = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  background-color: #181818;
  font-size: 20px;
`
export const GamingContainer = styled.div`
  display: flex;
  flex-direction: column;
  background-color: ${props => props.bgColor};
`
export const GamingCardContainer = styled.div`
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  margin: 15px;
`
export const NavListItemDark = styled.div`
  display: flex;
  flex-direction: row;
  height: 40px;
  width:100%
  justify-content: flex-start;
  align-items: center;
  align-self:center;
  background-color: ${props => props.navBg};

  margin: 5px;
`
export const CategoryDarkItem = styled.h1`
  font-family: 'Roboto';
  font-size: 28px;
  font-weight: 500;
  color: ${props => props.categoryColor};
  margin-left: 20px;
`

export const HeaderTopDarkContainer = styled.div`
  display: flex;
  flex-direction: row;
  background-color: ${props => props.bgColor};
  height: auto;
`
export const HomeRightDarkContainer = styled.div`
  display: flex;
  flex-direction: column;
  height: auto;
  width: 69%;
  background-color: ${props => props.bgColor};
  margin: 5px;
`