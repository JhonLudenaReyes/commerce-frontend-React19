import React from 'react';
import { Card, Button, Form, Row, Col, Alert } from 'react-bootstrap';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { commerceService } from '../services/commerceService';
import toast from 'react-hot-toast';

const processSchema = z.object({
  processDate: z.string().regex(/^\d{8}$/, "La fecha debe tener el formato DDMMYYYY"),
});

type ProcessFormData = z.infer<typeof processSchema>;

const ProcessScreen = () => {
  const { register, handleSubmit, formState: { errors } } = useForm<ProcessFormData>({
    resolver: zodResolver(processSchema),
    defaultValues: {
      processDate: new Date().toLocaleDateString('es-ES', { day: '2-digit', month: '2-digit', year: 'numeric' }).replace(/\//g, '')
    }
  });

  const onSubmit = async (data: ProcessFormData) => {
    const processPromise = commerceService.processDate(data.processDate);

    toast.promise(processPromise, {
      loading: 'Procesando información del día ' + data.processDate + '...',
      success: (res: any) => {
        // Ajustamos para capturar el valor que devuelve el SP (usualmente un número o un objeto con el campo)
        const count = typeof res.data === 'number' ? res.data : (res.data?.inserted_count ?? 0);
        
        if (count > 0) {
          return `Proceso finalizado: se detectaron y enviaron ${count} registros erróneos a cuarentena.`;
        }
        return 'Proceso completado exitosamente sin registros erróneos.';
      },
      error: 'Error al procesar la información en el servidor.',
    });
  };

  return (
    <Card className="shadow-sm">
      <Card.Header className="bg-success text-white">
        <h5 className="mb-0">Procesar Información por Fecha</h5>
      </Card.Header>
      <Card.Body>
        <Alert variant="info">
          Esta acción ejecutará la validación de registros para la fecha seleccionada. 
          Los registros inválidos serán movidos a la tabla de cuarentena.
        </Alert>

        <Form onSubmit={handleSubmit(onSubmit)}>
          <Row className="align-items-end">
            <Col md={6}>
              <Form.Group>
                <Form.Label>Fecha de Proceso (DDMMYYYY)</Form.Label>
                <Form.Control 
                  type="text" 
                  placeholder="Ej: 16062026"
                  isInvalid={!!errors.processDate}
                  {...register('processDate')}
                />
                <Form.Control.Feedback type="invalid">
                  {errors.processDate?.message}
                </Form.Control.Feedback>
              </Form.Group>
            </Col>
            <Col md={6}>
              <Button variant="primary" type="submit" className="w-100 mt-3 mt-md-0">
                <i className="bi bi-play-fill me-2"></i> Iniciar Procesamiento
              </Button>
            </Col>
          </Row>
        </Form>
      </Card.Body>
    </Card>
  );
};

export default ProcessScreen;
