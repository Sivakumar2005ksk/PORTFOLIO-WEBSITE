import React from 'react';
import { Container, Row, Col, ProgressBar } from 'react-bootstrap';

const skills = [
  { label: 'HTML / CSS', value: 95 },
  { label: 'JavaScript', value: 90 },
  { label: 'React', value: 85 },
  { label: 'Bootstrap', value: 90 },
];

const Skills = () => (
  <section id="skills" className="bg-light py-5">
    <Container>
      <h2 className="section-title text-center mb-4">Skills</h2>
      <Row className="justify-content-center">
        <Col lg={8}>
          {skills.map((s) => (
            <div key={s.label} className="mb-3">
              <strong>{s.label}</strong>
              <ProgressBar now={s.value} label={`${s.value}%`} className="skill-bar"/>
            </div>
          ))}
        </Col>
      </Row>
    </Container>
  </section>
);

export default Skills;
