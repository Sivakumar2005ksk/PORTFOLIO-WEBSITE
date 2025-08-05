import React from 'react';
import { Container, Row, Col, Form, Button } from 'react-bootstrap';

const Contact = () => (
  <section id="contact" className="bg-light py-5">
    <Container>
      <Row className="justify-content-center">
        <Col lg={8}>
          <h2 className="section-title mb-4 text-center">Contact Me</h2>
          <Form>
            <Row>
              <Col md={6} className="mb-3">
                <Form.Control type="text" placeholder="Name" />
              </Col>
              <Col md={6} className="mb-3">
                <Form.Control type="email" placeholder="Email" />
              </Col>
            </Row>
            <Form.Group className="mb-3">
              <Form.Control as="textarea" rows={5} placeholder="Message" />
            </Form.Group>
            <div className="text-center">
              <Button variant="brand" size="lg">Send</Button>
            </div>
          </Form>
        </Col>
      </Row>
    </Container>
  </section>
);

export default Contact;
