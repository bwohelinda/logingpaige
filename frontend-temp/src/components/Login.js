import React from 'react';
import { Form, Button, Container, Row, Col, Card } from 'react-bootstrap';

const Login = ({ onSwitchToRegister }) => {
  return (
    <Container className="mt-5">
      <Row className="justify-content-md-center">
        <Col md={4}>
          <Card className="p-4 shadow-sm">
            <h2 className="text-center mb-4">Login</h2>
            <Form>
              <Form.Group className="mb-3" controlId="formBasicEmail">
                <Form.Label>Email address</Form.Label>
                <Form.Control type="email" placeholder="Enter email" />
              </Form.Group>

              <Form.Group className="mb-3" controlId="formBasicPassword">
                <Form.Label>Password</Form.Label>
                <Form.Control type="password" placeholder="Password" />
              </Form.Group>

              <Button variant="primary" type="submit" className="w-100">
                Login
              </Button>
              <div className="mt-3 text-center">
                <small>Don't have an account? <a href="#" onClick={(e) => { e.preventDefault(); onSwitchToRegister(); }}>Register</a></small>
              </div>
            </Form>
          </Card>
          <div className="mt-3 text-center">
            <small className="text-muted">Made by <a href="https://github.com/bwohelinda" target="_blank" rel="noopener noreferrer">@bwohelinda</a></small>
          </div>
        </Col>
      </Row>
    </Container>
  );
};

export default Login;