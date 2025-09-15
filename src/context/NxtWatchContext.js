import React from 'react'

const NxtWatchContext = React.createContext({
  isDark: false,
  changeLightToDark: () => {},
  activeTab: 'Home',
  changeTab: () => {},
  savedVideos: [],
  addVideo: () => {},
})
export default NxtWatchContext
