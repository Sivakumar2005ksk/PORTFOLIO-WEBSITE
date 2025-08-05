import React from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';
import projImg from '../assets/project-thumb.jpg';

const Projects = () => (
  <section id="projects" className="py-5">
    <Container>
      <h2 className="section-title text-center mb-5">Projects</h2>
      <Row>
          <Col md={6} lg={4} key={1} className="mb-4">
            <Card className="shadow-sm h-100">
              <Card.Img variant="top" src={projImg} />
              <Card.Body>
                <Card.Title>LOGIN & REGISTRATION SYSTEM </Card.Title>
                <Card.Text>
                  Built a responsive Login & Registration system using React, Bootstrap, and React Router with client-side validation. Includes a secure login, account creation, and a personalized dashboard.
                </Card.Text>
                <Card.Link href="https://github.com/Sivakumar2005ksk/login-register-system">GitHub</Card.Link>
                <Card.Link href="#">Live Demo</Card.Link>
              </Card.Body>
            </Card>
          </Col>
            <Col md={6} lg={4} key={1} className="mb-4">
            <Card className="shadow-sm h-100">
              <Card.Img variant="top" src={projImg} />
              <Card.Body>
                <Card.Title>PORTFOLIO WEBSITE</Card.Title>
                <Card.Text>
                  Created a responsive portfolio website using React and Bootstrap. Showcases my skills, projects, and contact details with a clean, modern UI.
                </Card.Text>
                <Card.Link href="https://github.com/Sivakumar2005ksk/login-register-system">GitHub</Card.Link>
                <Card.Link href="#">Live Demo</Card.Link>
              </Card.Body>
            </Card>
          </Col>
      </Row>
    </Container>
  </section>
);

export default Projects;
