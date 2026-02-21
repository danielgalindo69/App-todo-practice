
import Fondoimg from '../assets/images/Fondoimg.jpg'
import './backgroundst.css'

function Background({ children }) {
  return (
    <div className="bg-wrapper">
      <img className="bg-image" src={Fondoimg} alt="Fondo" />
      <div className="bg-content">
        {children}
      </div>
    </div>
  )
}

export default Background