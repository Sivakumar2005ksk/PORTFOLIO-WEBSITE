import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import heroImg from '../assets/hero.jpg';
import { FaEnvelope, FaGithub, FaLinkedin } from 'react-icons/fa';
import '../custom.css';

const Hero = () => {
  return (
    <header className="hero-section d-flex align-items-center" style={{ minHeight: '100vh' }}>
      <Container fluid>
        <Row className="align-items-center">
          
          {/* Left Side */}
          <Col
            md={6}
            className="text-section d-flex flex-column justify-content-center p-5"
            style={{ backgroundColor: '#f4f4f4', height: '100vh' }}
          >
            <h6 className="text-secondary">Hey, I'm</h6>
            <h1 className="fw-bold display-4 text-dark">Siva Kumar K</h1>
            <h4 className="text-muted mb-4">Front-end Developer | UI Designer</h4>

            <div className="d-flex gap-4">
              <a href="mailto:youremail@example.com" className="text-dark" target="_blank" rel="noreferrer">
                <FaEnvelope size={28} />
              </a>
              <a href="https://github.com/yourgithub" className="text-dark" target="_blank" rel="noreferrer">
                <FaGithub size={28} />
              </a>
              <a href="https://linkedin.com/in/yourlinkedin" className="text-dark" target="_blank" rel="noreferrer">
                <FaLinkedin size={28} />
              </a>
            </div>
          </Col>

          {/* Right Side (Image in center with circular frame) */}
          <Col
            md={6}
            className="image-section d-flex justify-content-center align-items-center"
            style={{ backgroundColor: '#000', height: '100vh' }}
          >
            <div className="hero-image-wrapper">
              <img
                src={heroImg}
                alt="Siva Kumar"
                className="hero-img"
              />
            </div>
          </Col>

        </Row>
      </Container>
    </header>
  );
};

export default Hero;
