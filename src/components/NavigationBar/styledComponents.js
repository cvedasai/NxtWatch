import styled from 'styled-components'

export const NavDarkContainer = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  height: auto;
  width: 20%;
  margin: 20px;

  background-color: ${props => props.bgColor};
`
export const NavTop = styled.ul`
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  width: 90%;
  margin-bottom: 20px;
`
export const NavListItem = styled.li`
  display: flex;
  flex-direction: row;
  height: 20px;
  width:100%
  justify-content: flex-start;
  align-items: center;
  background-color: ${props => props.bgColor};

  margin: 5px;
`
export const Button = styled.button`
  height: 20px;
`

export const CategoryDark = styled.p`
  font-family: 'Roboto';
  font-size: 15px;
  font-weight: 500;
  color: ${props => props.color};
  margin-left: 20px;
`
export const NavBottom = styled.div`
  display: flex;
  background-color: transparent;
  flex-direction: column;
`

export const ContactUsDark = styled.p`
  font-family: 'Roboto';
  font-size: 25px;
  font-weight: 600;
  color: ${props => props.color};
`
export const SocialMediaIcons = styled.div`
  display: flex;
  flex-direction: row;
  background-color: transparent;
  margin: 5px;
`
export const Icon = styled.img`
  height: 25px;
  margin-right: 25px;
  width: 25px;
`

export const EnrollDark = styled.p`
  font-family: 'Roboto';
  font-size: 18px;
  font-weight: 500;
  color: ${props => props.color};
`