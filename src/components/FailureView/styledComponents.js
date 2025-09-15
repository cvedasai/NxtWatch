import styled from 'styled-components'

export const FailureDarkContainer = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  height: 90%;
  width: 69%;
  background-color: ${props => props.bgColor};
  margin: 5px;
`

export const FailureImage = styled.img`
  height: 200px;
  width: 200px;
  margin: 10px;
`

export const FailureDarkHeading = styled.h1`
  font-family: 'Roboto';
  font-size: 25px;
  font-weight: 550;
  color: ${props => props.color};
  margin: 5px;
`

export const FailDarkParagraph = styled.p`
  font-family: 'Roboto';
  font-size: 15px;
  text-align: center;
  color: ${props => props.color};
  margin: 5px;
`

export const RetryDarkButton = styled.button`
  height: 30px;
  width: 100px;
  background-color: ${props => props.buttonBgColor};
  border: none;
  border-radius: 5px;
  font-size: 13px;
  color: #ebebeb;
`