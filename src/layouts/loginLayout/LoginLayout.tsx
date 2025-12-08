import  { useEffect, useState } from 'react'
import { Outlet } from 'react-router-dom'
import './LoginLayout.scss';
import RocketSvg from '../../assets/svg/rocket-2-svgrepo-com.svg';
import {Container, Row, Col} from 'react-bootstrap'

const currentYear = new Date().getFullYear();
const LoginLayout = () => {

  const [currentTimestamp, setCurrentTimestamp] = useState<string>('');
  const [greet, setGreet] = useState<string>('');

  const getCurrentGreet = (currentHour: number): string => {
    if(currentHour >= 6 && currentHour <= 12) return 'Buenas Dias'
    if(currentHour >= 12 && currentHour < 18) return 'Buenas Tardes'
    return 'Buenas Noches';
  }

  useEffect(() => {
    const interval = setInterval(() => {
      const currentDate = new Date();
      const currentHour = currentDate.getHours();
      const greet = getCurrentGreet(currentHour);
  
      const hour = currentDate.getHours().toString().padStart(2,'0');
      const minute = currentDate.getMinutes().toString().padStart(2,'0');
      const seconds = currentDate.getSeconds().toString().padStart(2,'0');
      const output = `${hour}:${minute}:${seconds}`;
      setCurrentTimestamp(output);
      setGreet(greet);
    },1000)

    return () => {
      clearInterval(interval);
    }
  },[])


  return (
    <Container fluid className='mainContainer'>
      <Row className='full-height no-gutters'>
        <Col className='divHr d-none d-lg-flex'>
          <h1 className='text-white h1 font-bold'>
            {currentTimestamp}
          </h1>
          <h3 className='text-white mt-3 text-saludo'>{greet}</h3>
          <div className='mt-5'>
            <img src={RocketSvg} width={100} />
          </div>
          <div className='text-white div-copyright'>
              @copyrigth {currentYear}
          </div>
        </Col>
        <Col className='divDark full-height full-width'>
          <Outlet />
        </Col>
      </Row>
    </Container>
  )
}

export default LoginLayout;
