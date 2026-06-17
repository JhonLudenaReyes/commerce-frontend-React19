import { Card, Form, Button, Container, Row, Col } from "react-bootstrap";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

const loginSchema = z.object({
  username: z
    .string()
    .min(5, "El usuario debe tener al menos 5 caracteres")
    .max(10, "El usuario debe tener un máximo de 10 caracteres"),
  password: z
    .string()
    .min(5, "La contraseña debe tener al menos 5 caracteres")
    .max(10, "La contraseña debe tener un máximo de 10 caracteres"),
});

type LoginFormData = z.infer<typeof loginSchema>;

const LoginScreen = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  });

  const navigate = useNavigate();

  const onSubmit = (user: LoginFormData) => {
    // Aquí iría la lógica de autenticación
    if (user.username === "admin" && user.password === "admin") {
      toast.success(`Bienvenido, ${user.username}`);
      navigate("/upload");
    } else {
      toast.error(`Usuario y/o Contraseña incorrecta`);
      return;
    }
  };

  return (
    <Container className="mt-5">
      <Row className="justify-content-center">
        <Col md={5}>
          <Card className="shadow">
            <Card.Body className="p-4">
              <div className="text-center mb-4">
                <i
                  className="bi bi-person-lock"
                  style={{ fontSize: "3rem", color: "#0d6efd" }}
                ></i>
                <h3>Iniciar Sesión</h3>
              </div>
              <Form onSubmit={handleSubmit(onSubmit)}>
                <Form.Group className="mb-3">
                  <Form.Label>Usuario</Form.Label>
                  <Form.Control
                    type="text"
                    isInvalid={!!errors.username}
                    {...register("username")}
                  />
                  <Form.Control.Feedback type="invalid">
                    {errors.username?.message}
                  </Form.Control.Feedback>
                </Form.Group>

                <Form.Group className="mb-4">
                  <Form.Label>Contraseña</Form.Label>
                  <Form.Control
                    type="password"
                    isInvalid={!!errors.password}
                    {...register("password")}
                  />
                  <Form.Control.Feedback type="invalid">
                    {errors.password?.message}
                  </Form.Control.Feedback>
                </Form.Group>

                <Button variant="primary" type="submit" className="w-100 mb-3">
                  Ingresar
                </Button>

                <div className="text-center">
                  <small className="text-muted">
                    © 2026 Commerce Management System
                  </small>
                </div>
              </Form>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default LoginScreen;
