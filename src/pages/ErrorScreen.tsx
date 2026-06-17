import React, { useState, useEffect, useCallback } from "react";
import { Card, Table, Badge, Button } from "react-bootstrap";
import type { Quarantine } from "../schemas/commerceSchema";
import { commerceService } from "../services/commerceService";
import toast from "react-hot-toast";

const ErrorScreen = () => {
  const [quarantineData, setQuarantineData] = useState<Quarantine[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchQuarantine = useCallback(async () => {
    setLoading(true);
    try {
      const response = await commerceService.getQuarantine();
      setQuarantineData(response.data);
    } catch (error) {
      console.error("Error fetching quarantine:", error);
      toast.error("Error al obtener los registros de cuarentena.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchQuarantine();
  }, [fetchQuarantine]);

  const handleRefresh = () => {
    fetchQuarantine();
    toast.success("Datos actualizados");
  };

  return (
    <Card className="shadow-sm">
      <Card.Header className="bg-danger text-white d-flex justify-content-between align-items-center">
        <h5 className="mb-0">Registros en Cuarentena (Errores)</h5>
        <Button
          variant="outline-light"
          size="sm"
          onClick={handleRefresh}
          disabled={loading}
        >
          <i className={`bi bi-arrow-clockwise ${loading ? "spin" : ""}`}></i>{" "}
          Refrescar
        </Button>
      </Card.Header>
      <Card.Body>
        <div className="table-responsive">
          <Table striped bordered hover>
            <thead className="bg-light">
              <tr>
                <th>ID</th>
                <th>Motivo de Error</th>
                <th>Nombre Comercio</th>
                <th>Documento</th>
                <th>Fecha Proceso</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan={5} className="text-center py-4">
                    <div className="spinner-border text-primary" role="status">
                      <span className="visually-hidden">Cargando...</span>
                    </div>
                  </td>
                </tr>
              ) : quarantineData.length === 0 ? (
                <tr>
                  <td colSpan={5} className="text-center py-4">
                    No hay registros con errores.
                  </td>
                </tr>
              ) : (
                quarantineData.map((item) => (
                  <tr key={item.id}>
                    <td>{item.id}</td>
                    <td>
                      <Badge
                        bg="warning"
                        text="dark"
                        className="text-wrap text-start w-100"
                      >
                        {item.motivo}
                      </Badge>
                    </td>
                    <td>
                      {(item as any).nomcomred || (
                        <em className="text-muted">(vacío)</em>
                      )}
                    </td>
                    <td>{(item as any).numdoc || ""}</td>
                    <td>{(item as any).processDate || ""}</td>
                  </tr>
                ))
              )}
            </tbody>
          </Table>
        </div>
      </Card.Body>
    </Card>
  );
};

export default ErrorScreen;
