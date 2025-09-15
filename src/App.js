import {Component} from 'react'

import {Route, Switch, Redirect} from 'react-router-dom'
import Header from './components/Header'
import Home from './components/Home'

import Gaming from './components/Gaming'

import Login from './components/Login'

import Trending from './components/Trending'

import ProtectedRoute from './components/ProtectedRoute'

import NxtWatchContext from './context/NxtWatchContext'
import NotFound from './components/NotFound'

import VideoItemDetails from './components/VideoItemDetails'
import SavedVideos from './components/SavedVideos'

import {Container} from './styledComponents'

// Replace your code here
class App extends Component {
  state = {isDark: false, activeTab: 'Home', savedVideos: []}

  changeLightToDark = () => {
    this.setState(prevState => ({isDark: !prevState.isDark}))
  }

  changeTab = tab => {
    this.setState({activeTab: tab})
  }

  addVideo = video => {
    const {savedVideos} = this.state
    const index = savedVideos.findIndex(eachItem => eachItem.id === video.id)
    if (index === -1) {
      this.setState({savedVideos: [...savedVideos, video]})
    } else {
      savedVideos.splice(index, 1)
      this.setState({savedVideos})
    }
  }

  removeVideo = id => {
    const {savedVideos} = this.state
    this.setState({
      savedVideos: savedVideos.filter(eachItem => eachItem.id !== id),
    })
  }

  render() {
    const {isDark, activeTab, savedVideos} = this.state

    return (
      <Container>
        <NxtWatchContext.Provider
          value={{
            isDark,
            activeTab,
            changeTab: this.changeTab,
            changeLightToDark: this.changeLightToDark,
            savedVideos,
            addVideo: this.addVideo,
            removeVideo: this.removeVideo,
          }}
        >
          <Header />
          <Switch>
            <Route exact path="/login" component={Login} />
            <ProtectedRoute exact path="/" component={Home} />

            <ProtectedRoute exact path="/trending" component={Trending} />
            <ProtectedRoute exact path="/gaming" component={Gaming} />
            <ProtectedRoute
              exact
              path="/saved-videos"
              component={SavedVideos}
            />
            <ProtectedRoute
              exact
              path="/videos/:id"
              component={VideoItemDetails}
            />
            <Route path="/not-found" component={NotFound} />
            <Redirect to="not-found" />
          </Switch>
        </NxtWatchContext.Provider>
      </Container>
    )
  }
}

export default App
