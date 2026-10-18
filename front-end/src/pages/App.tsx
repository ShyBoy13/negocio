import styles from './App.module.scss'
import { Link } from 'react-router-dom'
import autenticar from '@/api/auth'

//import { verificar } from '../api/auth'

export default function App() {
  //const session = await verificar(); 
  autenticar()
  //if ( session.isAuth && session.user.permiso === 'admin') {
  return (
    <main id={styles.main}>
      <div className={styles.links}>
        <Link to="/cobro">Cobro</Link>
        <Link to="/recibos">Recibos</Link>
        <Link to="/productos">Productos</Link>
      </div>
    </main>
  )
}

//<NavLink to="/productos">Productos</NavLink>
//<NavLink to="/gastos">Gastos</NavLinkLink>



