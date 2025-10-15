import Cookies from 'js-cookie'

import './index.css'

const Dashboard = props => {
  const onClickLogout = () => {
    const {history} = props

    Cookies.remove('jwt_token')
    history.replace('/login')
  }

  return (
    <>
      <div className="home-container">
        <h1>WELCOME !!!</h1>
        <button
          type="button"
          className="logout-desktop-btn"
          onClick={onClickLogout}
        >
          Logout
        </button>
      </div>
    </>
  )
}

export default Dashboard
