import {Component} from 'react'
import {Redirect} from 'react-router-dom'
import Cookies from 'js-cookie'
import NxtWatchContext from '../../context/NxtWatchContext'

import {
  LoginLightContainer,
  LoginDarkContainer,
  LoginLightForm,
  LoginDarkForm,
  LoginImage,
  LoginLabelContainer,
  LabelLight,
  LabelDark,
  InputLight,
  InputDark,
  ShowPasswordContainer,
  CheckboxLight,
  CheckboxDark,
  CheckboxLabelLight,
  CheckboxLabelDark,
  LoginButton,
  ErrorMsg,
} from './styledComponents'

class Login extends Component {
  state = {
    username: '',
    password: '',
    showSubmitFailure: false,
    errorMsg: '',
    showPassword: false,
  }

  onChangeName = event => {
    this.setState({username: event.target.value})
  }

  onChangePassword = event => {
    this.setState({password: event.target.value})
  }

  onSubmitSuccess = jwtToken => {
    const {history} = this.props
    Cookies.set('jwt_token', jwtToken, {expires: 30})
    history.replace('/')
    console.log('Success')
  }

  onSubmitFailure = errorMsg => {
    this.setState({showSubmitFailure: true, errorMsg})
  }

  submitForm = async event => {
    event.preventDefault()
    const {username, password} = this.state
    const userDetails = {username, password}
    const apiUrl = 'https://apis.ccbp.in/login'
    const options = {
      method: 'POST',
      body: JSON.stringify(userDetails),
    }
    const response = await fetch(apiUrl, options)
    const data = await response.json()
    if (response.ok) {
      this.onSubmitSuccess(data.jwt_token)
    } else {
      this.onSubmitFailure(data.error_msg)
    }
  }

  onChangeCheckbox = () => {
    this.setState(prevState => ({showPassword: !prevState.showPassword}))
  }

  render() {
    const {username, password, showSubmitFailure, errorMsg, showPassword} =
      this.state
    const jwtToken = Cookies.get('jwt_token')
    if (jwtToken !== undefined) {
      return <Redirect to="/" />
    }

    return (
      <NxtWatchContext.Consumer>
        {value => {
          const {isDark} = value
          return (
            <>
              {isDark ? (
                <LoginDarkContainer>
                  <LoginDarkForm onSubmit={this.submitForm}>
                    <LoginImage
                      src="https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-dark-theme-img.png"
                      alt="website logo"
                    />
                    <LoginLabelContainer>
                      <LabelDark htmlFor="username">USERNAME</LabelDark>
                      <InputDark
                        id="username"
                        type="text"
                        placeholder="Username"
                        onChange={this.onChangeName}
                        value={username}
                      />
                    </LoginLabelContainer>
                    <LoginLabelContainer>
                      <LabelDark htmlFor="password">PASSWORD</LabelDark>
                      {showPassword ? (
                        <InputDark
                          id="password"
                          type="text"
                          placeholder="Password"
                          onChange={this.onChangePassword}
                          value={password}
                        />
                      ) : (
                        <InputDark
                          id="password"
                          type="password"
                          placeholder="Password"
                          onChange={this.onChangePassword}
                          value={password}
                        />
                      )}
                    </LoginLabelContainer>
                    <ShowPasswordContainer>
                      <CheckboxDark
                        id="checkbox"
                        type="checkbox"
                        onClick={this.onChangeCheckbox}
                      />
                      <CheckboxLabelDark htmlFor="checkbox">
                        Show Password
                      </CheckboxLabelDark>
                    </ShowPasswordContainer>
                    <LoginButton type="submit">Login</LoginButton>
                    {showSubmitFailure ? (
                      <ErrorMsg>*{errorMsg}</ErrorMsg>
                    ) : null}
                  </LoginDarkForm>
                </LoginDarkContainer>
              ) : (
                <LoginLightContainer>
                  <LoginLightForm onSubmit={this.submitForm}>
                    <LoginImage
                      src="https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-light-theme-img.png"
                      alt="profile"
                    />
                    <LoginLabelContainer>
                      <LabelLight htmlFor="username">USERNAME</LabelLight>
                      <InputLight
                        id="username"
                        type="text"
                        placeholder="Username"
                        onChange={this.onChangeName}
                        value={username}
                      />
                    </LoginLabelContainer>
                    <LoginLabelContainer>
                      <LabelLight htmlFor="password">PASSWORD</LabelLight>
                      {showPassword ? (
                        <InputLight
                          id="password"
                          type="text"
                          placeholder="Password"
                          onChange={this.onChangePassword}
                          value={password}
                        />
                      ) : (
                        <InputLight
                          id="password"
                          type="password"
                          placeholder="Password"
                          onChange={this.onChangePassword}
                          value={password}
                        />
                      )}
                    </LoginLabelContainer>
                    <ShowPasswordContainer>
                      <CheckboxLight
                        id="checkbox"
                        type="checkbox"
                        onClick={this.onChangeCheckbox}
                      />
                      <CheckboxLabelLight htmlFor="checkbox">
                        Show Password
                      </CheckboxLabelLight>
                    </ShowPasswordContainer>
                    <LoginButton type="submit">Login</LoginButton>
                    {showSubmitFailure ? (
                      <ErrorMsg>*{errorMsg}</ErrorMsg>
                    ) : null}
                  </LoginLightForm>
                </LoginLightContainer>
              )}
            </>
          )
        }}
      </NxtWatchContext.Consumer>
    )
  }
}
export default Login
