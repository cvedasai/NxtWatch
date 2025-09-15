import styled from 'styled-components'

export const NotFoundLightContainer = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  height: 90vh;
  background-color: ${props => props.bgColor};
`

export const NotFoundLightImage = styled.img`
  width: 400px;
  margin: 20px;
`

export const NotFoundDarkHeading = styled.h1`
  font-family: 'Roboto';
  font-size: 25px;
  font-weight: 550;
  color: ${props => props.color};
  margin: 10px;
`

export const NotFoundDarkParagraph = styled.p`
  font-family: 'Roboto';
  font-size: 15px;

  color: ${props => props.color};
  margin: 10px;
`