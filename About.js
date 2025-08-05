import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';

const About = () => (
  <section id="about" className="py-5">
    <Container>
      <Row className="justify-content-center">
        <Col lg={8}>
          <h2 className="section-title">About Me</h2>
          <p className="fs-5">
            I’m a product‑focused front‑end developer with 3 years of experience
            building responsive websites and web apps for startups.
          </p>
        </Col>
      </Row>
    </Container>
  </section>
);

export default About;
