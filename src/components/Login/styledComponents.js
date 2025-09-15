import styled from 'styled-components'

export const LoginLightContainer = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  height: 100vh;
  background-color: #f9f9f9;
  padding: 20px;
`
export const LoginDarkContainer = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  height: 100vh;
  background-color: #1e293b;
  padding: 20px;
`
export const LoginLightForm = styled.form`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  height: 350px;
  background-color: #ffffff;
  width: 350px;
  opacity: 0.5px;
`
export const LoginDarkForm = styled.form`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  height: 350px;
  width: 350px;
  background-color: #0f0f0f;
  opacity: 0.5px;
`
export const LoginImage = styled.img`
  height: 30px;
  width: 125px;
  margin: 30px;
`
export const LoginLabelContainer = styled.div`
  display: flex;
  flex-direction: column;
  margin: 5px;
  width: 100%;
  text-align: left;
`
export const LabelLight = styled.label`
  font-family: 'Roboto';
  font-size: 15px;
  font-weight: 500;
  color: #94a3b8;
`
export const LabelDark = styled.label`
  font-family: 'Roboto';
  font-size: 15px;
  font-weight: 500;
  color: #ffffff;
`
export const InputLight = styled.input`
  height: 35px;
  width: 90%;
  border: 0.5px solid #94a3b8;
  border-radius: 5px;
`
export const InputDark = styled.input`
  height: 35px;
  width: 90%;
  border: 0.5px solid #ffffff;
  border-radius: 5px;
`
export const ShowPasswordContainer = styled.div`
  display: flex;
  flex-direction: row;
  margin: 5px;
  text-align: left;
  align-self: flex-start;
`
export const CheckboxLight = styled.input`
  height: 20px;
  width: 20px;
  color: #f9f9f9;
  margin-right: 25px;
`
export const CheckboxDark = styled.input`
  height: 20px;
  width: 20px;
  color: #ffffff;
  margin-right: 25px;
`
export const CheckboxLabelLight = styled.label`
  font-family: 'Roboto';
  font-size: 15px;
  font-weight: 500;
  color: #1e293b;
`
export const CheckboxLabelDark = styled.label`
  font-family: 'Roboto';
  font-size: 15px;
  font-weight: 500;
  color: #ffffff;
`
export const LoginButton = styled.button`
  height: 30px;
  width: 90%;
  border-radius: 5px;
  background-color: #4f46e5;
  font-size: 14px;
  color: #ffffff;
  border: none;
`
export const ErrorMsg = styled.p`
  font-family: 'Roboto';
  font-size: 15px;

  color: #ff0b37;
`