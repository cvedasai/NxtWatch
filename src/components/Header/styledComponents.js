import styled from 'styled-components'

export const HeaderTotalContainer = styled.div`
  display: flex;
  flex-direction: column;
  height: auto;
`

export const HeaderTopDarkContainer = styled.div`
  display: flex;
  flex-direction: row;
  background-color: #181818;
  height: auto;
`
export const HeaderTopLightContainer = styled.div`
  display: flex;
  flex-direction: row;
  height: auto;
  background-color: #f9f9f9;
`

export const HeaderLightContainer = styled.div`
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  padding-left: 20px;
  padding-right: 40px;
  margin: 10px;
  background-color: #f9f9f9;
  height: 60px;
`
export const HeaderLightLogo = styled.img`
  height: 35px;
  width: 110px;
`
export const HomeButton = styled.button`
  height: 35px;
  width: 110px;
  border: none;
  background-color: transparent;
`
export const HeaderList = styled.ul`
  display: flex;
  flex-direction: row;
`
export const HeaderListItem = styled.li`
  height: 30px;
  width: 25px;
  margin-right: 20px;
`
export const ProfileImage = styled.img`
  height: 30px;
  width: 25px;
  margin-right: 20px;
`

export const HeaderDarkContainer = styled.div`
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  padding-left: 20px;
  padding-right: 80px;
  margin: 10px;
  background-color: ${props => props.bgColor};
  height: 60px;
`
export const HeaderDarkLogo = styled.img`
  height: 35px;
  width: 110px;
`

export const LogoutDarkButton = styled.button`
  height: 30px;
  width: 95px;
  border: 1px solid ${props => props.buttonColor};
  color: ${props => props.buttonColor};
  font-size: 14px;
  background-color: ${props => props.bgColor};
  border-radius: 5px;
`
export const ChangeButton = styled.button`
  height: 30px;
  width: 25px;
  margin-right: 20px;

  border: none;
`

export const NavDarkContainer = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  height: auto;
  width: 20%;
  margin: 20px;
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
  justify-content: flex-start;
  align-items: center;

  margin: 5px;
`
export const CategoryLight = styled.p`
  font-family: 'Roboto';
  font-size: 15px;
  font-weight: 500;
  color: #181818;
  margin-left: 20px;
`
export const CategoryDark = styled.p`
  font-family: 'Roboto';
  font-size: 15px;
  font-weight: 500;
  color: #f9f9f9;
  margin-left: 20px;
`
export const NavBottom = styled.div`
  display: flex;
  background-color: transparent;
  flex-direction: column;
`
export const ContactUsLight = styled.p`
  font-family: 'Roboto';
  font-size: 25px;
  font-weight: 600;
  color: #181818;
`
export const ContactUsDark = styled.p`
  font-family: 'Roboto';
  font-size: 25px;
  font-weight: 600;
  color: #f9f9f9;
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
export const EnrollLight = styled.p`
  font-family: 'Roboto';
  font-size: 18px;
  font-weight: 500;
  color: #181818;
`
export const EnrollDark = styled.p`
  font-family: 'Roboto';
  font-size: 18px;
  font-weight: 500;
  color: #f9f9f9;
`
export const HomeRightDarkContainer = styled.div`
  display: flex;
  flex-direction: column;
  height: auto;
  width: 69%;
  background-color: #181818;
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
export const SearchLightContainer = styled.div`
  display: flex;
  flex-direction: row;
  margin-bottom: 20px;
  background-color: transparent;
`

export const SearchDarkInput = styled.input`
  height: 35px;
  width: 80%;
  background-color: ${props => props.bgColor};
  border: 0.5px solid #ffffff;
  border-radius: 5px;
`

export const SearchDarkIcon = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  background-color: ${props => props.bgColor};
  font-size: 20px;
`
export const ModalContainer = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  background-color: ${props => props.bgColor};
  height: 150px;
  width: 250px;
`
export const ModalQuest = styled.p`
  font-family: 'Roboto';
  font-size: 20px;
  color: ${props => props.color};
`
export const ButtonsContainer = styled.div`
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  margin: 20px;
`
export const CloseButton = styled.button`
  height: 30px;
  width: 95px;
  border: 1px solid ${props => props.color};
  color: ${props => props.color};
  font-size: 14px;
  background-color: ${props => props.bgColor};
  border-radius: 5px;
`
    