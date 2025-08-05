import React from 'react';
import { Navbar, Nav, Container } from 'react-bootstrap';
import { HashLink } from 'react-router-hash-link';   // smooth scroll

const Navigation = () => (
  <Navbar expand="lg" fixed="top" bg="white" className="shadow-sm">
    <Container>
      <Navbar.Brand href="/">MyPortfolio</Navbar.Brand>
      <Navbar.Toggle />
      <Navbar.Collapse>
        <Nav className="ms-auto">
          {['about','skills','projects','contact'].map((item) => (
            <Nav.Link
              as={HashLink}
              smooth
              to={`/#${item}`}
              key={item}
              className="text-uppercase fw-semibold mx-lg-2"
            >
              {item}
            </Nav.Link>
          ))}
        </Nav>
      </Navbar.Collapse>
    </Container>
  </Navbar>
);

export default Navigation;
